#!/bin/sh
# Instantané du texte visible des pages services et tarifs du staging (sans scripts), pour comparer avant/après.
OUT=$1; mkdir -p $OUT
for s in strategie-digitale publicite-digitale agence-seo gestion-reseaux-sociaux creation-site-web production-video-ugc agence-intelligence-artificielle agence-geo agence-google-ads agence-meta-ads agence-shopify branding-identite-visuelle agence-e-commerce accompagnement-marketing-360 agence-tiktok-ads agence-linkedin-ads community-management marketing-influence generation-leads-b2b automatisation-marketing; do
  for p in /fr/$s /fr/tarifs/$s; do
    f=$OUT/$(echo $p | tr / _).txt
    curl -s -H "Host: staging.hookeddigitalagency.com" "http://127.0.0.1:3010$p" | sed -e "s/<script[^>]*>.*<\/script>//g" | sed -e "s/<[^>]*>/ /g" | tr -s " \n" | grep -v "self.__next" > $f
    printf "%s %s\n" "$(md5sum < $f | cut -c1-10)" "$p"
  done
done
