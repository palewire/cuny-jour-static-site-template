.PHONY: install dev lint format build test check

install:
	npm ci

dev:
	npm run dev

lint:
	npm run lint

format:
	npm run format

build:
	npm run build

test:
	npm run test

check: lint test build
