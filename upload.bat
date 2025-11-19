@echo off
echo Загрузка файлов на хостинг...

REM Замените эти данные на ваши
set FTP_HOST=your-ftp-host.com
set FTP_USER=your-username
set FTP_PASS=your-password
set REMOTE_DIR=/public_html

echo Подключение к FTP серверу...

REM Загружаем основные файлы
echo Загружаем index.html...
echo open %FTP_HOST% > ftp_commands.txt
echo user %FTP_USER% %FTP_PASS% >> ftp_commands.txt
echo cd %REMOTE_DIR% >> ftp_commands.txt
echo put index.html >> ftp_commands.txt
echo put java.js >> ftp_commands.txt
echo put style.css >> ftp_commands.txt
echo put email-config.js >> ftp_commands.txt
echo put send-email.php >> ftp_commands.txt
echo quit >> ftp_commands.txt

ftp -s:ftp_commands.txt
del ftp_commands.txt

echo Загрузка завершена!
pause

