set dotenv-load
set export

APP_NAME := "nimtech-design"

dev:
    pnpm dev

build:
    pnpm build

deploy:
    SBUMP_ENV_FILE=.env SBUMP_VERSION_VAR=APP_VERSION SBUMP_PACKAGE_FILES=package.json ../samna/sbump/sbump.sh patch --push-version
