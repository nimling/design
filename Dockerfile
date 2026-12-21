FROM nginx:alpine

RUN sed -i '1i load_module modules/ngx_http_js_module.so;' /etc/nginx/nginx.conf
COPY dist/ /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY mcp.js /etc/nginx/njs/mcp.js

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
