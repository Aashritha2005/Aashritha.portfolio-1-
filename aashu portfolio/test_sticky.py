from selenium import webdriver
from selenium.webdriver.chrome.options import Options
import time, json

options = Options()
options.add_argument(--headless=new)
options.add_argument(--disable-gpu)
options.add_argument(--window-size=1440,900)

driver = webdriver.Chrome(options=options)
driver.get(http://localhost:5173/)
time.sleep(2)

projects_el = driver.find_element(id, projects)
driver.execute_script(arguments[0].scrollIntoView({ behavior: 'instant', block: 'start' });, projects_el)
time.sleep(1)

js_query = return Array.from(document.querySelectorAll('#projects .sticky')).map((c, i) => ({ index: i, containerTop: Math.round(c.getBoundingClientRect().top), motionTop: Math.round(c.children[0].getBoundingClientRect().top), transform: c.children[0].style.transform }));

for scroll_y in [0, 200, 500, 1000, 1500]:
    if scroll_y > 0:
        driver.execute_script(fwindow.scrollBy(0, {scroll_y});)
        time.sleep(0.5)
    cards_pos = driver.execute_script(js_query)
    print(fScroll step +{scroll_y}:, json.dumps(cards_pos))

driver.quit()
