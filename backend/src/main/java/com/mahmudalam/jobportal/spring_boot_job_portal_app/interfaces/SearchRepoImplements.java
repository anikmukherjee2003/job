package com.mahmudalam.jobportal.spring_boot_job_portal_app.interfaces;

import com.mahmudalam.jobportal.spring_boot_job_portal_app.model.JobPostModel;
import com.mongodb.client.MongoClient;
import com.mongodb.client.MongoCollection;
import com.mongodb.client.MongoDatabase;
import com.mongodb.client.MongoCursor;
import org.bson.Document;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.mongodb.core.convert.MongoConverter;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;

@Component
public class SearchRepoImplements implements SearchRepository {

    @Autowired
    MongoClient client;

    @Autowired
    MongoConverter converter;

    @Value("${spring.data.mongodb.database}")
    private String databaseName;

    @Override
    public List<JobPostModel> findByText(String text) {
        return findJobs(text, null);
    }

    @Override
    public List<JobPostModel> findJobs(String text, String jobType) {
        final List<JobPostModel> jobPosts = new ArrayList<>();

        MongoDatabase database = client.getDatabase(databaseName);
        MongoCollection<Document> collection = database.getCollection("job_posts");

        Document searchQuery = buildSearchQuery(text, jobType);
        Document sortQuery = new Document("exp", -1);

        try (MongoCursor<Document> cursor = collection.find(searchQuery).sort(sortQuery).iterator()) {
            while (cursor.hasNext()) {
                jobPosts.add(converter.read(JobPostModel.class, cursor.next()));
            }
        }

        return jobPosts;
    }

    private Document buildSearchQuery(String text, String jobType) {
        List<Document> filters = new ArrayList<>();

        if (text != null && !text.trim().isEmpty()) {
            Pattern textPattern = Pattern.compile(Pattern.quote(text.trim()), Pattern.CASE_INSENSITIVE);
            filters.add(new Document("$or", List.of(
                    new Document("profile", textPattern),
                    new Document("companyName", textPattern),
                    new Document("desc", textPattern),
                    new Document("techs", textPattern),
                    new Document("jobType", textPattern)
            )));
        }

        if (jobType != null && !jobType.trim().isEmpty()) {
            Pattern jobTypePattern = Pattern.compile("^" + Pattern.quote(jobType.trim()) + "$", Pattern.CASE_INSENSITIVE);
            filters.add(new Document("jobType", jobTypePattern));
        }

        if (filters.isEmpty()) {
            return new Document();
        }

        if (filters.size() == 1) {
            return filters.get(0);
        }

        return new Document("$and", filters);
    }
}
