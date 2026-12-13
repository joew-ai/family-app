# System context

The Vue client reads public app configuration at build time. Cognito supplies identity. API Gateway verifies JWTs and Lambda handlers resolve household membership, enforce the central policy and access the app's DynamoDB table. The local API uses an in-memory repository. See the [authorization matrix](../security/authorization-matrix.md).

Consumers own deployment and rollback. Use versioned artifacts, preserve identity and table resources, enable point-in-time recovery, and test restore into a separate table before cutover. Validate account isolation and session restoration after release or rollback.
