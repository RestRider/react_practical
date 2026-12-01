.PHONY: up down build logs

# Сборка и запуск в фоне
up:
	docker compose up -d --build

# Запуск с выводом логов в терминал (остановка по Ctrl+C)
start:
	docker compose up --build

# Остановка и удаление контейнеров
down:
	docker compose down

# Просмотр логов
logs:
	docker compose logs -f