Steps used to deploy on S3 and EC2 instance:

S3 Deployment Steps:
- Created an S3 bucket.
- Edited "Block Public Access" settings to allow public access.
- Enabled static website hosting.
- Added a bucket policy to make bucket content publicly available:

{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::cs642-hw1-part1-01232026/*"
    }
  ]
}

- Configured index document.
- Configured default error document.
- Tested and confirmed website endpoint.

EC2 Deployment Steps:
- Create an EC2 instance 
- Select Amazon Linux 2 AMI (Free Tier Eligible)
- Choose instance type t2.micro (Free Tier Eligible)
- Configure instance details (default VPC and subnet were used)
- Specify storage volume (default 8 GB gp2, Free Tier Eligible)
- Add tags (e.g., Name = cs642-hw1-ec2)
- Create a new security group and attach it to the instance
- Allow inbound HTTP traffic on port 80 from anywhere (0.0.0.0/0)
- Allow inbound SSH traffic on port 22 from my IP
- Create a new key pair (.pem file) and download it locally
- Connect to the EC2 instance using SSH and the key pair
- Install Apache web server using sudo yum install httpd -y
- Start Apache and enable it to run on boot
- Upload HTML, CSS, and image files from local machine to the EC2 instance using scp
- Move uploaded files to /var/www/html/ using sudo mv
- Verify files are accessible by visiting the public IPv4 address of the EC2 instance in a browser

s3: http://cs642-hw1-part1-01232026.s3-website-us-east-1.amazonaws.com

ec2: http://100.31.109.91/

Note: Bootstrap was listed as optional in the assignment description. I confirmed with the professor that using Bootstrap is optional.