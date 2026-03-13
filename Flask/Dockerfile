FROM python:3.11-alpine

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

RUN apk add --no-cache gcc musl-dev

RUN mkdir -p /app/database && chmod -R 777 /app/database

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN chmod -R 777 /app/database 2>/dev/null || true

EXPOSE 5000

ENTRYPOINT ["python3", "app.py"]