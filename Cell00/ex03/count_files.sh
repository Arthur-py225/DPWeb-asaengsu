#!/bin/bash

find . -mindepth 1 -maxdepth 1 \( -type f -o -type d \) | wc -1 |tr -d ' '
