import uuid
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait

options = webdriver.ChromeOptions()
options.add_argument("--headless=new")
with webdriver.Chrome(options=options) as browser:
    wait = WebDriverWait(browser, 12)
    def click(label):
        wait.until(lambda driver: driver.find_element(By.XPATH, f"//button[normalize-space(.)='{label}']") if driver.find_elements(By.XPATH, f"//button[normalize-space(.)='{label}']") else False).click()

    def fill(name, value):
        browser.find_element(By.NAME, name).send_keys(value)

    browser.get("http://localhost:8080/library.html")
    click("English")
    click("Create account")
    password = uuid.uuid4().hex
    for name, value in {"firstname":"Ada","lastname":"Reader","phone":"123","email":uuid.uuid4().hex+"@example.com","password":password,"password_confirmation":password}.items():
        fill(name, value)
    browser.find_element(By.CSS_SELECTOR, "form button").click()
    click("New public article")
    fill("title", "Rendering check")
    fill("fullText", "<em>Untrusted markup</em>")
    click("العربية")
    assert browser.find_element(By.NAME,"title").get_attribute("value") == "Rendering check"
    click("English")
    click("Save publicly")
    click("Read article")
    wait.until(lambda driver: "<em>Untrusted markup</em>" in driver.find_element(By.ID, "view").text)
    assert not browser.find_elements(By.CSS_SELECTOR, "#view em")
    click("Arabic glossary")
    fill("article", "Éthique & énergie.")
    click("Build glossary")
    wait.until(lambda driver: driver.find_elements(By.TAG_NAME, "dd"))
    assert browser.find_element(By.TAG_NAME, "dd").text == "طاقة"
    click("Sign out")
    wait.until(lambda driver: driver.find_element(By.ID, "heading").text == "Discover papers")
