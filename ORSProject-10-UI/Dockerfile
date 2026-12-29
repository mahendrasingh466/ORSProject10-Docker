
FROM tomcat:9.0-jdk11-temurin

RUN rm -rf /usr/local/tomcat/webapps/*

COPY dist/orsproject-10-ui/ /usr/local/tomcat/webapps/frontend/

EXPOSE 8080

CMD ["catalina.sh", "run"]
