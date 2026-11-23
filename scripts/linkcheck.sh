#!/bin/bash
# Crawls internal links from / on a running server and reports non-200 responses.
B=${1:-http://localhost:3100}
seen=""
queue="/"
bad=0
tmp=$(mktemp)
while [ -n "$queue" ]; do
  p=${queue%% *}; queue=${queue#"$p"}; queue=${queue# }
  case " $seen " in *" $p "*) continue;; esac
  seen="$seen $p"
  code=$(curl -s -o "$tmp" -w "%{http_code}" "$B$p")
  [ "$code" != "200" ] && { echo "BAD $code $p"; bad=1; }
  for l in $(grep -oE 'href="/[^"#?]*"' "$tmp" | sed 's/href="//;s/"$//' | grep -vE '^/_next|\.(webp|ico|png|svg|css|js)$' | sort -u); do
    case " $seen $queue " in *" $l "*) ;; *) queue="$queue $l";; esac
  done
done
rm -f "$tmp"
echo "pages checked: $(echo $seen | wc -w)"
echo "bad=$bad"
