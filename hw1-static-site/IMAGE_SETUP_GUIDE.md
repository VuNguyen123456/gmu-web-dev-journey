# Image Setup Guide

## Option 1: Local Folder (Development)

### Steps:
1. Create an `images` folder in the same directory as `scwp.html`
2. Place your images in that folder (e.g., `profile.jpg`, `project1.png`)
3. Reference them in HTML using relative paths:

```html
<!-- Same directory level -->
<img src="images/profile.jpg" alt="Profile Picture">

<!-- Or with ./ prefix -->
<img src="./images/profile.jpg" alt="Profile Picture">
```

### Folder Structure:
```
hw1/part 1/
  ├── scwp.html
  └── images/
      ├── profile.jpg
      ├── project1.png
      └── project2.jpg
```

---

## Option 2: AWS S3 (Production/Hosting)

### Steps:

1. **Upload to S3:**
   - Create an S3 bucket (e.g., `my-portfolio-images`)
   - Upload your images to the bucket
   - Make them publicly accessible OR use CloudFront

2. **Get the URL:**
   - **Direct S3 URL format:**
     ```
     https://your-bucket-name.s3.region.amazonaws.com/path/to/image.jpg
     ```
     Example:
     ```
     https://my-portfolio-images.s3.us-east-1.amazonaws.com/profile.jpg
     ```

   - **CloudFront URL (recommended for better performance):**
     ```
     https://your-cloudfront-domain.cloudfront.net/images/profile.jpg
     ```

3. **Reference in HTML:**
```html
<!-- Direct S3 URL -->
<img src="https://my-portfolio-images.s3.us-east-1.amazonaws.com/profile.jpg" alt="Profile">

<!-- CloudFront URL (better performance) -->
<img src="https://d1234567890.cloudfront.net/images/profile.jpg" alt="Profile">
```

### S3 Bucket Setup Tips:

1. **Public Access:**
   - Go to bucket → Permissions → Block public access → Edit → Uncheck "Block all public access"
   - Add bucket policy to allow public read access

2. **CloudFront (Recommended):**
   - Create a CloudFront distribution pointing to your S3 bucket
   - Faster loading, better caching, HTTPS support
   - Use CloudFront URL instead of direct S3 URL

3. **Best Practices:**
   - Use descriptive folder structure: `images/profile/`, `images/projects/`
   - Optimize images before uploading (compress, resize)
   - Use appropriate file formats (WebP for modern browsers, JPG/PNG for compatibility)

---

## Quick Example

**Local (Development):**
```html
<img src="images/my-photo.jpg" alt="My Photo">
```

**S3 (Production):**
```html
<img src="https://my-bucket.s3.us-east-1.amazonaws.com/images/my-photo.jpg" alt="My Photo">
```

Both work the same way in your HTML - just change the `src` attribute!
