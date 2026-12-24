# Civic – Raport de testare

## 1. Linkul Ghid

- Pași: din catalog am apăsat „Ghid”.
- Observat: la `/ajutor` apărea „Pagină inexistentă”.
- Așteptat: deschiderea ghidului la `/ghid`.
- Cauză: în `src/App.jsx`, componenta App folosea adrese diferite pentru NavLink și Route.
- Corecție: am schimbat destinația linkului în `/ghid`.
- Retestare: se deschide „Ghid de utilizare”. Meniul „Servicii” revine la catalog.

## 2. Resetarea filtrelor

- Pași: am ales Transport, am căutat „PERMIS” și am apăsat „Resetează”.
- Observat: căutarea se golea, dar rămâneau categoria Transport și două rezultate.
- Așteptat: „Toate categoriile”, câmp gol și șase rezultate.
- Cauză: în `src/Catalog.jsx`, funcția reset din Catalog modifica doar query.
- Corecție: am adăugat `setCategory('')` în aceeași funcție.
- Retestare: căutarea combinată găsește doar „Preschimbarea permisului”. După resetare apar toate cele șase servicii.

## 3. Taxa zero în fișa serviciului

- Pași: am deschis „Detalii” la „Confirmarea domiciliului”.
- Observat: cardul indica „Gratuit”, iar fișa afișa „Nespecificată”.
- Așteptat: „Gratuit” în ambele locuri.
- Cauză: în `src/Details.jsx`, componenta Details evalua valoarea numerică 0 drept fals.
- Corecție: am comparat taxa explicit cu 0 și am păstrat unitatea „lei” pentru taxele pozitive.
- Retestare: domiciliul apare gratuit, iar permisul costă 180 lei. Titlurile, taxele, termenele și actele celor șase fișe corespund datelor din `src/services.js`.

## Servicii favorite

Am creat pagina Favorites la `/favorite`. Catalog și Favorites refolosesc ServiceCard, care primește prin props starea serviciului și funcția de adăugare sau eliminare. Linkul „Detalii” folosește parametrul `id` pentru a identifica serviciul în datele locale.

App păstrează într-o stare React lista de identificatori. Dacă identificatorul există, apăsarea butonului îl elimină. În caz contrar, îl adaugă o singură dată. Contorul din meniu afișează lungimea listei. La încărcare, App citește lista din localStorage, iar după modificări o salvează sub cheia `civic.favorites`.

### Verificări pe copia locală în Chromium

- Am adăugat „Confirmarea domiciliului” și „Preschimbarea permisului”. Contorul a ajuns la 2.
- După reîncărcarea paginii de favorite au rămas ambele carduri. Din al doilea card s-a deschis fișa permisului.
- După eliminări, contorul a trecut la 1 și apoi la 0. Linkul din lista goală a deschis catalogul cu șase servicii.
- O adresă necunoscută și un identificator inexistent au oferit o cale de întoarcere la catalog.
- Comanda `npm run build` s-a încheiat cu succes.
