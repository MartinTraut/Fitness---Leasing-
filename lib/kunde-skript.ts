/** Läuft im <head> vor dem ersten Bild: gemerkte Kundenart oder ?kunde=privat an <html> schreiben.
 *  Der Parameter verschwindet danach aus der Adresse, sonst überschriebe er beim Neuladen eine spätere Wahl.
 *  Eigene Datei, weil Serverkomponenten aus einem "use client"-Modul keinen Text lesen können. */
export const KUNDE_SCHLUESSEL = "kunde"
export const KUNDE_SKRIPT = `(function(){try{var g=function(k){return k==="privat"||k==="firma"?k:null},q=g(new URLSearchParams(location.search).get("kunde")),k=q||g(localStorage.getItem("${KUNDE_SCHLUESSEL}"));if(k)document.documentElement.dataset.kunde=k;if(q){localStorage.setItem("${KUNDE_SCHLUESSEL}",q);var u=new URL(location.href);u.searchParams.delete("kunde");history.replaceState(history.state,"",u)}}catch(e){}})()`
