rem ################################################################################
rem #
rem #   File:       build.bat
rem #   Content:    build a package abnd push it to a docker registry
rem #
rem ################################################################################


docker build -t gdr.htl-villach.at/stoefflf/strapi-app-stoefflf:1.0 .
docker push gdr.htl-villach.at/stoefflf/strapi-app-stoefflf:1.0


