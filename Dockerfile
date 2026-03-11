# Gunakan image resmi Nginx
FROM nginx:latest

# Copy build hasil React ke dalam Nginx
COPY dist /usr/share/nginx/html

# Copy konfigurasi Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
