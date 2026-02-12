set dotenv-load
set export

APP_NAME := "nimtech-design"

dev:
    pnpm dev

build:
    pnpm build

deploy:
    SBUMP_ENV_FILE=.env SBUMP_VERSION_VAR=APP_VERSION SBUMP_PACKAGE_FILES=package.json ../samna/sbump/sbump.sh patch --push-version

dev-docker: build
    docker build -t {{APP_NAME}}:latest .
    docker run --rm -p 8080:80 {{APP_NAME}}:latest
