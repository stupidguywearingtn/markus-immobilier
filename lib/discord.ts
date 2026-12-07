/**
 * Invitation Discord de l'agence — VIDE = aucun lien Discord affiché.
 *
 * 2026-12-07 : l'invitation `discord.gg/fSyn28G5U` répondait « Unknown Invite »
 * (API Discord, code 10006) depuis au moins le 01/11/2026. Liens retirés du
 * pied de page et de la section « Nos réseaux » de l'accueil, avec l'accord de
 * Yanis. Pour les remettre : coller ici une invitation PERMANENTE (sans
 * expiration, sans limite d'utilisations), puis vérifier
 * `https://discord.com/api/v9/invites/<code>` → doit rendre un objet `guild`.
 */
export const DISCORD_INVITE = "";
