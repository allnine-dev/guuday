# Guuday Deployment Guide

## 🚀 Production Deployment

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Domain name
- SSL certificate
- Ollama AI server (or cloud AI service)
- RevenueCat account for subscriptions

### Environment Variables

Create a `.env.production` file with the following variables:

```bash
# Database
DATABASE_URL="postgresql://username:password@host:port/database"

# NextAuth.js
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-super-secret-key-here"

# OAuth Providers
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
GITHUB_CLIENT_ID="your-github-client-id"
GITHUB_CLIENT_SECRET="your-github-client-secret"

# AI Configuration
OLLAMA_BASE_URL="http://your-ollama-server:11434"
OLLAMA_MODEL="qwen2.5-coder:3b"

# RevenueCat
REVENUECAT_API_KEY="your-revenuecat-api-key"
REVENUECAT_WEBHOOK_SECRET="your-webhook-secret"

# File Upload
UPLOAD_DIR="/var/uploads"
MAX_FILE_SIZE="10485760"

# Email (optional)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
```

### Deployment Options

#### Option 1: Vercel (Recommended)

1. **Connect Repository**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   vercel --prod
   ```

2. **Configure Environment Variables**
   - Go to Vercel Dashboard → Project → Settings → Environment Variables
   - Add all production environment variables

3. **Database Setup**
   ```bash
   # Run migrations
   npx prisma migrate deploy
   npx prisma generate
   ```

#### Option 2: Docker

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine
   
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production
   
   COPY . .
   RUN npm run build
   
   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Build and Run**
   ```bash
   docker build -t guuday .
   docker run -p 3000:3000 --env-file .env.production guuday
   ```

#### Option 3: VPS/Cloud Server

1. **Server Setup**
   ```bash
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Install PM2
   npm install -g pm2
   ```

2. **Deploy Application**
   ```bash
   # Clone repository
   git clone https://github.com/yourusername/guuday.git
   cd guuday
   
   # Install dependencies
   npm ci --only=production
   
   # Build application
   npm run build
   
   # Start with PM2
   pm2 start npm --name "guuday" -- start
   pm2 save
   pm2 startup
   ```

### Database Migration

```bash
# Production migration
npx prisma migrate deploy

# Generate Prisma client
npx prisma generate

# Seed database (optional)
npx prisma db seed
```

### SSL Certificate

#### Using Let's Encrypt (Certbot)

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d yourdomain.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

### Nginx Configuration

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;
    
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Monitoring & Logging

#### Health Check Endpoint

Create `app/api/health/route.ts`:

```typescript
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    // Check database connection
    await prisma.$queryRaw`SELECT 1`
    
    return NextResponse.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    })
  } catch (error) {
    return NextResponse.json(
      { status: 'unhealthy', error: 'Database connection failed' },
      { status: 503 }
    )
  }
}
```

#### PM2 Monitoring

```bash
# Monitor processes
pm2 monit

# View logs
pm2 logs guuday

# Restart application
pm2 restart guuday
```

### Security Checklist

- [ ] HTTPS enabled with valid SSL certificate
- [ ] Environment variables secured
- [ ] Database credentials rotated
- [ ] CORS configured properly
- [ ] Rate limiting implemented
- [ ] File upload restrictions in place
- [ ] Security headers configured
- [ ] Regular security updates scheduled

### Performance Optimization

1. **Enable Compression**
   ```javascript
   // next.config.js
   module.exports = {
     compress: true,
     // ... other config
   }
   ```

2. **CDN Setup**
   - Configure Cloudflare or AWS CloudFront
   - Cache static assets
   - Enable image optimization

3. **Database Optimization**
   - Add database indexes
   - Enable connection pooling
   - Monitor query performance

### Backup Strategy

```bash
# Database backup
pg_dump $DATABASE_URL > backup-$(date +%Y%m%d).sql

# File backup
tar -czf uploads-backup-$(date +%Y%m%d).tar.gz uploads/

# Automated backup script
#!/bin/bash
DATE=$(date +%Y%m%d)
pg_dump $DATABASE_URL > /backups/db-$DATE.sql
tar -czf /backups/files-$DATE.tar.gz uploads/
# Upload to cloud storage
```

### Troubleshooting

#### Common Issues

1. **Database Connection Errors**
   - Check DATABASE_URL format
   - Verify network connectivity
   - Check firewall settings

2. **OAuth Issues**
   - Verify redirect URLs
   - Check client credentials
   - Ensure NEXTAUTH_URL is correct

3. **File Upload Problems**
   - Check UPLOAD_DIR permissions
   - Verify MAX_FILE_SIZE setting
   - Monitor disk space

#### Logs Location

- Application logs: `pm2 logs guuday`
- Nginx logs: `/var/log/nginx/`
- System logs: `/var/log/syslog`

### Support

For deployment issues:
- Check the troubleshooting section
- Review application logs
- Contact support at support@guuday.com
