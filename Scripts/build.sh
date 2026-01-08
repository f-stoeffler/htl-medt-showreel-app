#!/bin/bash
################################################################################
#
#   File:       build.sh
#   Content:    build a package abnd push it to a docker registry
#
################################################################################


docker build -t gdr.htl-villach.at/htl-it/docker-deployment/strapi-app:1.0 .
docker push gdr.htl-villach.at/htl-it/docker-deployment/strapi-app:1.0


