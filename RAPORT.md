# Civic – Raport de testare

## 1. Linkul Ghid

- Pași: din catalog am apăsat „Ghid”.
- Observat: la `/ajutor` apărea „Pagină inexistentă”.
- Așteptat: deschiderea ghidului la `/ghid`.
- Cauză: în `src/App.jsx`, componenta App folosea adrese diferite pentru NavLink și Route.
- Corecție: am schimbat destinația linkului în `/ghid`.
- Retestare: se deschide „Ghid de utilizare”. Meniul „Servicii” revine la catalog.
