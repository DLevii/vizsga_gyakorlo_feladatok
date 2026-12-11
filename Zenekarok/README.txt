1. Importáld a mellékelt SQL fájlt phpMyAdminban egy friss adatbázisba.
   Ha az eredeti adatbázist már importáltad, csak ezt futtasd:
   ALTER TABLE rock_zenekarok_70s.zenekarok MODIFY id INT NOT NULL AUTO_INCREMENT;
2. A .env fájlban ellenőrizd a MySQL portját és a belépési adatokat.
   A beállított port 3307; ha nálad 3306, írd át a DB_PORT értékét.
3. A projektmappában nyiss terminált: npm install
4. Indítás: node server.js
5. Postman Import: Backend_teszt.json, majd futtasd a kollekciót.
   A sikeres POST minden futtatáskor új rekordot hoz létre.
6. Leadás előtt nevezd át a mappát és a ZIP-et a saját nevedre.

A feladat táblázatában szereplő /api/stilus útvonalat használtuk.
Az id automatikus, a POST kérésben nem kötelező megadni.
A stílusok azonosítója is visszatér a későbbi lenyíló listához.
A kollekció előkészített teszteket tartalmaz, nem tényleges futási eredményeket.
