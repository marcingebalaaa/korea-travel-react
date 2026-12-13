# KoreaTravel – Przewodnik po Korei Południowej (React)

## Opis projektu
KoreaTravel to responsywna aplikacja internetowa pełniąca rolę przewodnika po Korei Południowej, zmigrowana z czystego HTML/CSS/JS do biblioteki **React** z wykorzystaniem narzędzia **Vite**. Projekt podzielono na komponenty wielokrotnego użytku z wydzieloną warstwą danych oraz automatycznym procesem budowania i wdrażania na GitHub Pages za pomocą **GitHub Actions**.

### Funkcjonalności
- **Tryb ciemny / jasny** (`useState` + `useEffect`) z zapamiętywaniem wyboru w `localStorage`
- **Responsywne menu mobilne (hamburger)** (`useState`) dostosowane do ekranów smartfonów
- **Interaktywna galeria zdjęć** z oknem powiększenia typu modal/lightbox (`useState`, przekazywanie callbacków przez `props`)
- **Quiz wiedzy o Korei Południowej** (`useState`) z natychmiastową informacją zwrotną oraz zapisem najlepszego wyniku w `localStorage`

## Wykorzystane technologie
- **React 19** i **JSX** (komponenty funkcyjne, `props`, `useState`, `useEffect`)
- **JavaScript**
- **HTML5** i **CSS3** (Flexbox, CSS Grid, Media Queries)
- **Vite** oraz **Node.js / npm**
- **Git**, **GitHub**, **GitHub Actions** i **GitHub Pages**

## Uruchomienie projektu lokalnie

1. Sklonuj repozytorium:
   ```bash
   git clone https://github.com/marcingebalaaa/korea-travel-react.git
   cd korea-travel-react
   ```

2. Zainstaluj zależności:
   ```bash
   npm install
   ```

3. Uruchom serwer deweloperski:
   ```bash
   npm run dev
   ```
   Aplikacja będzie dostępna lokalnie pod adresem wskazanym w terminalu (domyślnie `http://localhost:5173/`).

4. Zbudowanie wersji produkcyjnej (opcjonalnie):
   ```bash
   npm run build
   ```

## Linki
- **Repozytorium GitHub:** https://github.com/marcingebalaaa/korea-travel-react
- **Opublikowana strona (GitHub Pages):** https://marcingebalaaa.github.io/korea-travel-react/

## Autor
Marcin Gębala 103379 TI 5.9