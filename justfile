set dotenv-load
set export

APP_NAME := "nimtech-design"

install:
    pnpm install
    go install github.com/nimling/sbump/cmd@latest
    mv "$(go env GOPATH)/bin/cmd" "$(go env GOPATH)/bin/sbump"

dev:
    pnpm dev

build:
    pnpm build

deploy:
    sbump patch --env APP_VERSION --json package.json@.version --push-version

dev-docker: build
    docker build -t {{APP_NAME}}:latest .
    docker run --rm -p 8080:80 {{APP_NAME}}:latest
