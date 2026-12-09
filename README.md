# Ulkoilusää – kurssityön aloituspohja

## Mikä toimii tässä vaiheessa

- Paikkakunnan haku ja viiden päivän ennuste Open-Meteosta.
- Responsiiviset ennustekortit ja peruskäyttö näppäimistöllä.
- Virhe- ja lataustila ilmoitetaan ruudunlukijalle.

## Käynnistäminen

Avaa tämä kansio editorissa ja käynnistä paikallinen staattinen palvelin (esimerkiksi VS Coden Live Server). Avaa sen näyttämä osoite selaimessa. `index.html`-tiedostoa ei kannata avata suoraan tiedostona, koska moduuliskriptit tarvitsevat palvelimen.

## Seuraavat tehtävät sinulle

1. Luo Firebase-projekti ja lisää tähän web-sovellus. Ota käyttöön sähköposti-/salasanakirjautuminen sekä Cloud Firestore.
2. Lisää Firebase SDK projektiin ja siirrä kirjautuminen omaan `auth.js`-tiedostoon. Älä julkaise ylläpitäjän palvelutilin avaimia selaimessa.
3. Lisää kirjautumis- ja rekisteröitymislomake sekä kirjautumistilan näkyvä ilmaisu.
4. Tallenna käyttäjän suosikkipaikkakunnat Firestoreen käyttäjäkohtaisesti. Kokoelman voi nimetä `users/{uid}/favorites`.
5. Lisää käyttöliittymään suosikin tallennus ja poisto. Näytä tallennetut paikat kirjautuneelle käyttäjälle.
6. Kun perustoiminta on valmis, testaa puhelinleveys ja kaksi ajantasaista selainta. Kirjaa testien päivä, laite/selaimen versio, tulos sekä latausaika yhteen lyhyeen raporttiin.

## Kurssin arviointikriteerien jäljitys

| Kriteeri | Tässä toteutuksessa / seuraavaksi |
| --- | --- |
| Käytännöllinen sisältö | Sään ja viiden päivän ennusteen avulla ulkoilun suunnittelu |
| Tiedon tutkiminen | Hae paikkakunta ja vertaa lämpötilaa sekä sateen mahdollisuutta |
| Yhtenäinen ja selkeä ulkoasu | Sama ylä- ja alatunniste, selkeät osiot, näkyvät lataus- ja virheviestit |
| WCAG / käytettävyys | Otsikkorakenne, nimetyt lomakekentät, kontrasti, näppäimistöfokus ja `aria-live`; tarkista vielä kontrastit ja koko näkymä käsin |
| Responsiivisuus | Kortit mukautuvat kapeaan näyttöön; testiraportti on vielä tehtävä |
| Firebase Authentication + Firestore | Seuraava toteutusvaihe |
| Kolmannen osapuolen palvelu | Open-Meteo Geocoding- ja Forecast-rajapinnat |
| Uusimmat selaimet | Testiraportti on vielä tehtävä |
| Latausaika | Testiraportti on vielä tehtävä |
