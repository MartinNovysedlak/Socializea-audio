"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import { Shield } from 'lucide-react';
import { openCookieSettings } from '@/lib/cookieConsent';
import { COMPANY } from '@/lib/company';

const PodmienkyPouzivania = () => {
  return (
    <>
      <SeoHead
        path="/podmienky-pouzivania"
        breadcrumbs={[
          { name: 'Domov', path: '/' },
          { name: 'Ochrana súkromia', path: '/podmienky-pouzivania' },
        ]}
      />

      <main className="min-h-screen bg-[#020721]">
        <Navbar />
        <div className="pt-36 pb-16 md:pb-24 container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-[#BD20D3]/10 border border-[#BD20D3]/30 rounded-full flex items-center justify-center text-[#BD20D3]">
                <Shield size={20} />
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Zásady ochrany súkromia</h1>
            </div>

            <p className="text-gray-400 text-sm border-b border-white/5 pb-4">
              <strong className="text-white">Posledná aktualizácia</strong> 8. 12. 2026
            </p>

            <div className="text-gray-300 space-y-6 text-sm md:text-base leading-relaxed">
              <h2 className="text-xl font-bold text-white">1. Úvodné ustanovenia</h2>
              <p>
                Tieto zásady opisujú používanie webu <strong className="text-white">socializea-audio.com</strong>, spracúvanie osobných údajov a možnosti nastavenia súkromia.
              </p>
              <p>
                Prevádzkovateľom webu a osobných údajov je <strong className="text-white">{COMPANY.owner}, {COMPANY.brand}</strong>,{' '}
                {COMPANY.fullAddress}. Kontaktovať nás môžete na{' '}
                <a className="underline underline-offset-2" href={COMPANY.emailHref}>{COMPANY.email}</a>{' '}
                alebo na čísle <a className="underline underline-offset-2" href={COMPANY.phoneHref}>{COMPANY.phone}</a>.
              </p>

              <h2 className="text-xl font-bold text-white">2. Rozsah a dostupnosť služieb</h2>
              <p>
                Web predstavuje techniku na prenájom a predaj, DJ služby, kontakty a články. Cez katalóg, košík a formuláre nám môžete poslať dopyt. Informácie o cenách a dostupnosti spresníme v konkrétnej ponuke. Pri údržbe alebo technickom výpadku môžete využiť e-mail alebo telefón.
              </p>

              <h2 className="text-xl font-bold text-white">3. Autorské práva a duševné vlastníctvo</h2>
              <p>
                Texty, fotografie, grafika a ďalší obsah sú chránené v rozsahu Autorského zákona č. 185/2015 Z. z. Obsah možno použiť podľa uplatniteľnej licencie, so súhlasom nositeľa práv alebo v rozsahu zákonnej výnimky. Značky výrobcov označujú ponúkané výrobky.
              </p>

              <h2 className="text-xl font-bold text-white">4. Používanie webovej stránky</h2>
              <p>
                Do formulárov uvádzajte pravdivé údaje potrebné na vybavenie otázky alebo zákazky. Pri komunikácii rešpektujte práva iných osôb a vyhnite sa nevyžiadaným správam či zásahom do fungovania webu.
              </p>

              <h2 className="text-xl font-bold text-white">5. Prihlásenie do administrácie</h2>
              <p>
                Katalóg, košík aj formuláre sú dostupné bez zákazníckeho účtu. Prihlásenie slúži administrátorom webu. Prehliadač administrátora uchováva informáciu o prihlásení v úložisku relácie.
              </p>

              <h2 className="text-xl font-bold text-white">6. Ochrana osobných údajov</h2>
              <h3 className="text-lg font-bold text-white mt-6">6.1. Účely a právne základy</h3>
              <p>
                <strong className="text-white">Dopyt, rezervácia a zákazka.</strong> Pri odoslaní formulára spracúvame podľa jeho typu meno, e-mail, telefón, obsah správy, vybranú techniku a služby, termín a údaje o mieste alebo doprave. Pri uzatvorení a plnení zmluvy používame aj potrebné identifikačné, platobné a zmluvné údaje. V podpísanej zmluve môže byť aj dátum narodenia, ak je potrebný na spoľahlivú identifikáciu osoby. Rodné číslo spracúvame len vtedy, ak je na identifikáciu nevyhnutné podľa{' '}
                <a className="underline underline-offset-2" href="https://static.slov-lex.sk/static/SK/ZZ/2018/18/20260818.html#paragraf-78">§ 78 ods. 4 zákona č. 18/2018 Z. z.</a>
                Právnym základom sú kroky pred uzavretím zmluvy na vašu žiadosť alebo jej plnenie podľa čl. 6 ods. 1 písm. b) GDPR. Povinné údaje sú určené formulárom. Bez kontaktných údajov alebo údajov potrebných na požadované plnenie nemusíme vedieť odpovedať alebo zákazku vybaviť.
              </p>
              <p>
                <strong className="text-white">Komunikácia, bezpečnosť a nároky.</strong> Pri všeobecných otázkach, komunikácii s kontaktnými osobami objednávateľa, ochrane webu a pri uplatňovaní nárokov spracúvame potrebné kontaktné, prevádzkové a zmluvné údaje podľa čl. 6 ods. 1 písm. f) GDPR. Naším oprávneným záujmom je odpovedať na správy, zorganizovať zákazku, zabezpečiť web a preukázať alebo obhájiť nároky. Kontaktné údaje osoby poverenej zákazkou môžeme dostať od objednávateľa. Technické systémy pri pripojení môžu spracúvať IP adresu a údaje o požiadavke a prehliadači.
              </p>
              <p>
                <strong className="text-white">Zákonné povinnosti.</strong> Údaje z dokladov spracúvame v rozsahu, ktorý vyžadujú uplatniteľné účtovné a daňové predpisy, podľa čl. 6 ods. 1 písm. c) GDPR.
              </p>
              <p>
                <strong className="text-white">Analytika návštevnosti.</strong> Ak ju povolíte, spracúvame náhodný identifikátor relácie, navštívené stránky vrátane časti adresy za otáznikom, zdroj návštevy, čas na stránke, mieru posúvania, rozmery okna a údaje o kliknutiach vrátane označenia alebo krátkeho textu prvku. Údaje používame na vyhodnotenie fungovania webu a zlepšenie jeho používania. Právnym základom je súhlas podľa čl. 6 ods. 1 písm. a) GDPR. Ide o pseudonymný identifikátor relácie, ktorý umožňuje udalosti spájať.
              </p>
              <p>
                O potvrdení dopytu a zákazky rozhoduje človek. Kalkulačka dopravy poskytuje odhad ceny podľa zadaného miesta.
              </p>

              <h3 className="text-lg font-bold text-white mt-6">6.2. Príjemcovia a externé služby</h3>
              <p>
                Údaje sprístupňujeme v potrebnom rozsahu osobám vybavujúcim zákazku a dodávateľom, ktorí zabezpečujú prevádzku webu a e-mailu. Web prevádzkujeme na službe Vercel. EmailJS sprostredkúva odoslanie údajov z formulárov do našej e-mailovej schránky. Supabase používame pre katalóg a databázu analytických udalostí. Pri úhrade prevodom údaje spracúvajú banky. Podľa okolností môžu byť príjemcami aj dodávatelia dohodnutého plnenia, účtovné, daňové alebo právne služby či orgány s právom na prístup k údajom.
              </p>
              <p>
                Mapové podklady sa načítavajú od CARTO a mapová knižnica na kontaktnej stránke z unpkg. Pri vyhľadávaní miesta doručenia alebo výbere miesta na mape sa zadaný výraz alebo vybrané súradnice môžu poslať službe OpenStreetMap Nominatim. Niektoré obrázky sa načítavajú zo serverov Unsplash. Tieto služby pri pripojení dostávajú technické údaje, napríklad IP adresu. Pri vyžiadaní mapy alebo výpočtu dopravy používame potrebné údaje na zobrazenie mapy alebo vypracovanie požadovaného odhadu.
              </p>

              <h3 className="text-lg font-bold text-white mt-6">6.3. Prenosy mimo Európskeho hospodárskeho priestoru</h3>
              <p>
                Pri medzinárodných poskytovateľoch závisí možnosť prenosu mimo EHP od použitej služby a jej nastavenia. Pri prenose, za ktorý zodpovedáme, sa postupuje podľa kapitoly V GDPR. O informáciu o konkrétnom prenose, uplatnenom mechanizme a o kópiu použitých záruk alebo o miesto, kde sú dostupné, môžete požiadať na kontaktnom e-maile.
              </p>

              <h3 className="text-lg font-bold text-white mt-6">6.4. Uchovávanie údajov</h3>
              <p>
                Správy a dopyty uchovávame podľa trvania komunikácie a potreby vybavenia alebo nadviazania na dopyt. Zmluvné podklady uchovávame počas zákazky a ďalej podľa lehôt na uplatnenie alebo obhajobu nárokov. Pri účtovných a daňových dokladoch rozhodujú zákonné lehoty. Pri technických záznamoch vychádzame z času potrebného na prevádzku, bezpečnosť a riešenie incidentov. Čistenie jednotlivých analytických udalostí je nastavené na záznamy staršie ako 90 dní. Denné súhrny podľa stránok slúžia na dlhodobejšie porovnávanie návštevnosti.
              </p>

              <h3 className="text-lg font-bold text-white mt-6">6.5. Vaše práva</h3>
              <p>
                Na kontaktnom e-maile alebo poštovej adrese môžete požiadať o prístup k údajom a ich kópiu, opravu, výmaz alebo obmedzenie spracúvania za podmienok GDPR. Pri automatizovanom spracúvaní založenom na súhlase alebo zmluve môžete za podmienok GDPR požiadať o prenosnosť údajov, ktoré ste nám poskytli.
              </p>
              <p>
                <strong className="text-white">Právo namietať.</strong> Proti spracúvaniu založenému na oprávnenom záujme môžete namietať z dôvodov, ktoré sa týkajú vašej situácie. Súhlas môžete kedykoľvek odvolať bez vplyvu na zákonnosť spracúvania do odvolania.
              </p>
              <p>
                Máte právo podať sťažnosť príslušnému dozornému orgánu. Na Slovensku môžete podať návrh na začatie konania{' '}
                <a className="underline underline-offset-2" href="https://dataprotection.gov.sk/sk/urad/konanie-ochrane-osobnych-udajov/">
                  Úradu na ochranu osobných údajov Slovenskej republiky
                </a>.
              </p>

              <h2 className="text-xl font-bold text-white">7. Cookies a úložisko prehliadača</h2>
              <p>
                Pravidlá pre ukladanie údajov na zariadení podľa § 109 ods. 8 zákona č. 452/2021 Z. z. sa vzťahujú aj na podobné úložiská prehliadača. Voliteľná analytika je pri prvom otvorení vypnutá a zapína sa po vašom súhlase.
              </p>
              <p>
                <strong className="text-white">Fungovanie webu.</strong> Úložisko prehliadača si pamätá položky a balíky v košíku a voľbu v nastaveniach cookies vrátane času jej uloženia. Úložisko relácie pomáha pri návrate na predchádzajúce miesto v katalógu a slúži pri prihlásení administrátora. Uložený košík a voľbu možno odstrániť vymazaním údajov tohto webu v prehliadači.
              </p>
              <p>
                <strong className="text-white">Analytika a marketing.</strong> Po povolení analytiky sa v prehliadači ukladá náhodný identifikátor a čas poslednej analytickej udalosti. Po viac než 30 minútach nečinnosti dostane ďalšia analytická návšteva nový identifikátor. Nastavenia môžu zobraziť aj marketingovú voľbu. Táto voľba aktuálne nespúšťa reklamné meranie na webe.
              </p>
              <p>
                Výber môžete zmeniť v{' '}
                <button type="button" className="underline underline-offset-2 hover:text-white" onClick={openCookieSettings}>nastaveniach cookies</button>{' '}
                alebo cez odkaz v pätičke. Voľbou „Len nevyhnutné“ vypnete zber nových analytických udalostí na tomto zariadení. Vymazaním údajov webu obnovíte zobrazenie ponuky nastavení a vymažete aj uložený košík.
              </p>

              <h2 className="text-xl font-bold text-white">8. Zodpovednosť</h2>
              <p>
                Informácie v katalógu a kalkulačke slúžia na orientáciu pri výbere. Dohodnutý rozsah, termín a cenu určuje konkrétna zákazka. Zodpovednosť za prevádzku webu a dohodnuté plnenia sa posudzuje podľa zákona a zmluvy so zachovaním záväzných práv spotrebiteľa.
              </p>

              <h2 className="text-xl font-bold text-white">9. Odkazy na tretie strany</h2>
              <p>
                Pri otvorení odkazu na sociálnu sieť, mapu alebo inú externú službu sa uplatnia pravidlá poskytovateľa danej služby. Údaje odosielané pri zobrazovaní mapových a obrazových podkladov na tomto webe opisuje časť 6.2.
              </p>

              <h2 className="text-xl font-bold text-white">10. Zmluva uzatváraná na diaľku</h2>
              <p>
                Pri spotrebiteľskej zmluve uzavretej na diaľku sa uplatňuje zákon č. 108/2024 Z. z. Pred uzavretím takejto zmluvy poskytujeme zákonné informácie vrátane poučenia o odstúpení a vzorového formulára, ak sa vyžadujú. Rozhodujú údaje o konkrétnom plnení a spôsob uzavretia zmluvy.
              </p>

              <h2 className="text-xl font-bold text-white">11. Riešenie sporov</h2>
              <p>
                Otázku, výhradu alebo žiadosť o nápravu nám môžete doručiť e-mailom alebo poštou. Pri spotrebiteľskom spore môže spotrebiteľ za zákonných podmienok využiť alternatívne riešenie sporu podľa zákona č. 391/2015 Z. z. Právo obrátiť sa na súd tým zostáva zachované.
              </p>

              <h2 className="text-xl font-bold text-white">12. Záverečné ustanovenia</h2>
              <p>
                Dátum poslednej aktualizácie je uvedený v úvode. Zmeny dohodnutých zákaziek sa potvrdzujú spôsobom podľa zmluvy a zákona.
              </p>

              <div className="border-t border-white/5 pt-6 mt-6 text-xs text-gray-500">
                <p>{COMPANY.owner}, {COMPANY.brand}, {COMPANY.fullAddress}</p>
                <p className="mt-1">{COMPANY.email}, {COMPANY.phone}, socializea-audio.com</p>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    </>
  );
};

export default PodmienkyPouzivania;
