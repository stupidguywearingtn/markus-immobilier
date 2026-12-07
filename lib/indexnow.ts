/**
 * IndexNow (Bing, Yandex, Seznam, Naver…) — ajouté le 2026-12-07.
 *
 * Le fichier de clé est servi à la racine : /e5df73433b0070e7fd2cd864572922db.txt (public/).
 * Après chaque déploiement qui modifie des pages, pinger les URL modifiées :
 *
 *   curl -s -X POST https://api.indexnow.org/indexnow \
 *     -H "Content-Type: application/json; charset=utf-8" \
 *     -d '{"host":"www.markusimmobilier.fr","key":"e5df73433b0070e7fd2cd864572922db",
 *          "keyLocation":"https://www.markusimmobilier.fr/e5df73433b0070e7fd2cd864572922db.txt",
 *          "urlList":["https://www.markusimmobilier.fr/<page>"]}'
 *
 * Réponse 200 ou 202 = reçu. Ne pinger que des URL réellement modifiées
 * (pas tout le sitemap à chaque run).
 */
export const INDEXNOW_KEY = "e5df73433b0070e7fd2cd864572922db";
export const INDEXNOW_KEY_URL = `https://www.markusimmobilier.fr/${INDEXNOW_KEY}.txt`;
