import os,uuid
from selenium import webdriver
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.common.keys import Keys
edge=os.getenv("EDGE")
options=webdriver.EdgeOptions() if edge else webdriver.ChromeOptions()
options.add_argument("--headless=new")
options.add_argument("--window-size=1440,1000")
with (webdriver.Edge if edge else webdriver.Chrome)(options=options) as b:
    wait=WebDriverWait(b,10)
    def find(css):
        return wait.until(lambda _: b.find_element("css selector",css))
    def click(css):
        el=find(css)
        b.execute_script("arguments[0].scrollIntoView({block:'center'})",el)
        el.click()
    try:
        b.get("http://localhost:8080")
        find("input")
        assert b.execute_script("return document.fonts.ready.then(()=>document.fonts.check('16px Behiej'))")
        if edge:b.save_screenshot("outputs/original-home.png")
        click("a[href='/login']")
        click("a[href='/register']")
        wait.until(lambda _:len(b.find_elements("css selector","form input"))==6)
        pwd=uuid.uuid4().hex
        for el,val in zip(b.find_elements("css selector","form input"),["Test","Reader",uuid.uuid4().hex+"@example.com","123",pwd,pwd]):
            el.send_keys(val)
        click("button[type=submit]")
        find("a[href*='specific/article']")
        find("input").send_keys("digital transformation",Keys.ENTER)
        click("[id='core-0']")
        find("#spt")
        b.back()
        find("[id='core-0']")
        b.back()
        click("a[href*='specific/article']")
        find("textarea").send_keys("Éthique & énergie. <em>x</em>")
        click(".container button.v-btn")
        term=find("#spt sr d")
        assert "طاقة" in find("#spt").get_attribute("textContent")
        assert not b.find_elements("css selector","#spt em")
        assert "<em>x</em>" in find("#spt").get_attribute("textContent")
        from selenium.webdriver import ActionChains
        ActionChains(b).move_to_element(find("#spt sr")).perform()
        wait.until(lambda _:term.is_displayed())
        if edge:b.save_screenshot("outputs/original-reader.png")
        print("Original UI passed")
    except Exception:
        print(b.current_url,find("body").text[:300])
        raise

