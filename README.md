# Base Creators Nexus

A production-ready reputation and verification API for the Ethereum ecosystem, focusing on Base and Farcaster creators.

## Features

- **Identity Verification**: Link Farcaster FIDs to Base wallet addresses.
- **Badge Management**: Automated claiming and validation of creator badges.
- **DAO Access**: Role-based access control for Web3 communities.
- **Analytics**: Track creator reputation scores.
- **Enterprise Patterns**: Middleware-based logging, error handling, and rate limiting.

## Architecture

- **Layered Architecture**: Controllers -> Services -> Repositories.
- **Type Safety**: Full TypeScript implementation.
- **Database**: PostgreSQL with relational integrity.
- **Caching**: Redis for high-performance lookups.

## Quick Start

1. Copy `.env.example` to `.env` and configure variables.
2. Run migrations: `npm run migrate`.
3. Start server: `npm run dev`.

## Health Check

Access the health endpoint at: `GET /health`