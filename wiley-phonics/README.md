# Wiley Teaches Reading & Phonics

A K–5 web-based phonics, fluency, and comprehension game with audio, adaptive difficulty, and session reports.

## Features

- Letter naming and letter sounds
- CVC, digraphs, nonsense words, sight words
- Phoneme-based blending and segmentation (via system-generated audio)
- User accounts and grade-based progression
- Simple PDF-like session report download

## Tech Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Java (Spring Boot)
- Data: JSON word lists
- Hosting: GitHub Live Server (frontend), backend run locally or on a server

## Run Backend

```bash
cd backend
mvn spring-boot:run
```

## Run Frontend

```bash
cd public
# Use a local web server (e.g., Python)
python -m http.server 3000
```

Then open `http://localhost:3000` in your browser.

## Project Structure

- `backend/` - Spring Boot REST API
- `public/` - HTML, CSS, JavaScript frontend
- `public/data/` - JSON data files (letters, words, passages)
- `public/audio/` - Audio files for phoneme playback

## Development

Developed by **Mr. Ellis Nuamah** of Mercyhurst University in collaboration with **Mrs. Fisher** (Robert Benjamin Wiley School)

## License

MIT License
