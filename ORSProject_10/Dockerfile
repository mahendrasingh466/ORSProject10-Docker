
# Use Java 11 as the base image
FROM eclipse-temurin:11-jre

# Set working directory
WORKDIR /app

# Copy Spring Boot JAR file
COPY target/ORSProject_10-0.0.1-SNAPSHOT.jar app.jar

# Expose port 8080
EXPOSE 8080

# Run Spring Boot application
CMD ["java", "-jar", "app.jar"]
