# Amplify Gen 2 Backend

This folder contains the Amplify Gen 2 backend configuration for the marketplace application.

## Structure

- `backend.ts` - Main backend definition that combines all resources
- `auth/resource.ts` - Authentication configuration (Cognito)
- `data/resource.ts` - Data (GraphQL API) configuration
- `data/schema.graphql` - GraphQL schema definition for your data models

## Setup Instructions

### 1. Install Dependencies

First, add Amplify packages to your project:

```bash
npm install @aws-amplify/backend @aws-amplify/backend-cli
npm install -D @aws-amplify/cli
```

### 2. Initialize Amplify

From the project root:

```bash
npx amplify sandbox
```

This will:
- Start a local sandbox environment
- Deploy your backend locally
- Generate configuration files in `amplify_outputs.json`

### 3. Connect Frontend

In your frontend app (`src/main.tsx` or appropriate initialization file):

```typescript
import { Amplify } from 'aws-amplify';
import outputs from '../../amplify_outputs.json';

Amplify.configure(outputs);
```

### 4. Deploy to AWS

To deploy to a cloud environment:

```bash
npx amplify env add  # Add a new environment (e.g., 'prod')
npx amplify deploy   # Deploy to AWS
```

## Configuration

### Environment Variables

Create `.env.local` in the root directory:

```
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
AWS_REGION=us-east-1
```

### Update Callback URLs

Before deploying to production, update the callback URLs in `auth/resource.ts` to match your domain.

## Next Steps

1. Customize the GraphQL schema in `data/schema.graphql`
2. Add more authentication providers if needed in `auth/resource.ts`
3. Add additional resources (Storage, Functions, etc.) as needed
4. Test locally with `amplify sandbox`
5. Deploy to AWS with `amplify deploy`

## Useful Commands

```bash
# Start local sandbox
npx amplify sandbox

# Generate TypeScript client code
npx amplify generate

# Check logs
npx amplify logs

# Explore your data
npx amplify sandbox --outputs-file amplify_outputs.json
```

## References

- [Amplify Gen 2 Documentation](https://docs.amplify.aws/gen2/)
- [Amplify Data Documentation](https://docs.amplify.aws/gen2/data/)
- [Amplify Auth Documentation](https://docs.amplify.aws/gen2/auth/)
