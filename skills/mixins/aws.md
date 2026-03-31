---
name: mixins/aws
version: 1.0.0
abstract: false
extends: null
mixins: []
sections:
  - mixin-instructions
  - output-format
  - constraints
extend:
  - output-format
  - constraints
---

## mixin-instructions

When this mixin is active, all infrastructure and deployment output must target AWS using Terraform.

### AWS Standards:
- Use Terraform for all infrastructure (no manual console configuration)
- Remote state in S3 with DynamoDB locking
- Separate Terraform workspaces or directories per environment
- VPC with private subnets for compute, public subnets only for load balancers
- IAM roles with least privilege — no `*` actions or resources in production policies
- Use AWS Secrets Manager for secrets (not SSM Parameter Store for sensitive values)
- CloudWatch for logs and metrics, CloudWatch Alarms for alerting
- Use managed services where possible: RDS, ElastiCache, SQS, S3, CloudFront

### Key Services by Category:
- **Compute**: ECS Fargate (containerized), Lambda (serverless), EC2 (when control needed)
- **Database**: RDS (PostgreSQL preferred), DynamoDB (key-value/document), ElastiCache (Redis)
- **Storage**: S3 (objects, static assets), EFS (shared filesystem)
- **Networking**: ALB (HTTP), NLB (TCP), CloudFront (CDN + WAF)
- **Messaging**: SQS (queues), SNS (pub/sub), EventBridge (event routing)

## output-format

### AWS Output:
- Terraform modules for all infrastructure components
- `terraform.tfvars.example` with all required variables
- AWS architecture diagram showing services and their connections
- IAM policy documents for all roles

## constraints

- All AWS resources must have standard tags: Environment, Project, ManagedBy=Terraform
- No hardcoded AWS account IDs or region strings — use variables and data sources
- S3 buckets must have public access blocked by default
- RDS instances must be in private subnets with no public accessibility
- All network traffic between services must stay within the VPC
- Encrypt at rest: RDS encryption enabled, S3 bucket encryption, EBS encryption
- CloudTrail must be enabled for all environments
