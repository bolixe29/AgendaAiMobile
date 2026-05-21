import subprocess
import time
import pyautogui

pyautogui.FAILSAFE = True

print("Abrindo Spotify...")
subprocess.Popen("spotify")

time.sleep(8)

print("Movendo o mouse para o centro da tela...")
pyautogui.moveTo(800, 400, duration=2)

time.sleep(1)

print("Clicando...")
pyautogui.click()

time.sleep(2)

print("Movendo para o botão fechar do Spotify...")
pyautogui.moveTo(1880, 15, duration=2)

time.sleep(1)

print("Clicando no X...")
pyautogui.click()

print("Finalizado.")