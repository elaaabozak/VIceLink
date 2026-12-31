#!/bin/sh
# Linux or WSL: apt install g++-mingw-w64-x86-64. SDK: the "build/native" folder of Microsoft.Web.WebView2 1.0.2903.40.
set -e
SDK=${1:?Usage: sh build.sh PATH/build/native}
# The files of the page, carried by the app: after any change of them, a new version of the app is needed.
node carry.mjs ../site
cp "$SDK/x64/WebView2Loader.dll" .
x86_64-w64-mingw32-windres app.rc app.o
x86_64-w64-mingw32-g++ -std=c++17 -O2 -municode -mwindows -static -s -Wall -Wno-unknown-pragmas -I. -I"$SDK/include" $EXTRA vicelink.cpp app.o -o VIceLink.exe -lole32 -lshell32 -ladvapi32 -ldwmapi -lmsimg32 -lwinhttp -lbcrypt -lgdi32 -lcrypt32 -lshlwapi -lgdiplus -luuid
x86_64-w64-mingw32-windres setup.rc setup.o
x86_64-w64-mingw32-g++ -std=c++17 -O2 -municode -mwindows -static -s -Wall setup.cpp setup.o -o VIceLink-Setup.exe -lgdiplus -lole32 -lshell32 -ladvapi32 -lgdi32 -luuid
# Second argument: visocial.html. The apps already installed read the version and the SHA-256 there and update themselves.
if [ -n "$2" ];then
 V=$(sed -n 's/#define VL_TEXT "\(.*\)"/\1/p' version.h);S=$(sha256sum VIceLink-Setup.exe | cut -c1-64)
 sed -i "s/name=\"vicelink-app\" content=\"[^\"]*\"/name=\"vicelink-app\" content=\"$V $S\"/" "$2"
fi
