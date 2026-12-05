#!/bin/sh
set -eu
upstream=${BACKEND_UPSTREAM:-backend:8000}
case "$upstream" in https://*) host=${upstream#https://}; scheme=https;; http://*) host=${upstream#http://}; scheme=http;; *) host=$upstream; scheme=http;; esac
case "$host" in ''|*[!A-Za-z0-9.:-]*) echo 'Invalid backend host' >&2; exit 1;; esac
sed "s|BACKEND_ORIGIN|$scheme://$host|g" /etc/frontend.conf > /tmp/frontend.conf
exec nginx -e stderr -c /tmp/frontend.conf -g 'daemon off;'
