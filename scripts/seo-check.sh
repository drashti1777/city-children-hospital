#!/bin/bash
# Reports pages in the sitemap that share a meta description. bash scripts/seo-check.sh [base]
B=${1:-http://localhost:3100}
for u in $(curl -s "$B/sitemap.xml" | grep -oE '<loc>[^<]+' | sed 's#<loc>https://citychildrenhospital.org##'); do
  d=$(curl -s "$B${u:-/}" | grep -oE 'name="description" content="[^"]*' | head -1)
  echo "$(echo "$d" | md5sum | cut -c1-8) ${u:-/}"
done | sort | awk '{n[$1]++; p[$1]=p[$1]" "$2} END {dup=0; for (k in n) if (n[k]>1) {print "duplicate:" p[k]; dup=1} if (!dup) print "all descriptions unique"}'
