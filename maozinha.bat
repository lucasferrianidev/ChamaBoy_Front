@echo off
echo Iniciando limpeza...
cd C:\estudos\chamaboy
cd android
.\gradlew.bat clean
cd ..
Remove-Item -Recurse -Force android\.gradle
Remove-Item -Recurse -Force android\app\build
Remove-Item -Recurse -Force android\build
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
echo Limpeza concluída!
npm install
echo Dependências instaladas!
echo Executando no Android
npx react-native run-android

pause