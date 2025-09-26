#!/bin/bash

# Laravel プロセスがすでに動いているか確認
LARAVEL_PID=$(pgrep -f "php artisan serve")
VITE_PID=$(pgrep -f "vite")

if [ -n "$LARAVEL_PID" ]; then
    echo "Laravel サーバーはすでに起動しています (PID: $LARAVEL_PID)"
else
    nohup php artisan serve > laravel.log 2>&1 &
    echo "Laravel サーバーをバックグラウンドで起動しました"
fi

if [ -n "$VITE_PID" ]; then
    echo "Vite はすでに起動しています (PID: $VITE_PID)"
else
    nohup npm run dev > vite.log 2>&1 &
    echo "Vite をバックグラウンドで起動しました"
fi

