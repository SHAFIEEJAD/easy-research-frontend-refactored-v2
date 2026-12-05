import os,uuid,time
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
    def language(lang):
        rtl=lang=="ar"
        click(".v-toolbar__items button[aria-haspopup]")
        label="عربي" if rtl else "English"
        time.sleep(.4)
        wait.until(lambda _:b.find_element("xpath","//*[contains(@class,'v-list-item__title') and text()='"+label+"']")).click()
        check(lang)
    def check(lang):
        wait.until(lambda _: b.execute_script("""
            const rect = el => el.getBoundingClientRect();
            const logo = rect(document.querySelector('#nav .v-toolbar__title .v-image'));
            const controls = [...document.querySelectorAll('#nav .v-toolbar__items, #nav .hidden-md-and-up button')]
                .map(rect).find(r => r.width > 0);
            const labels = [...document.querySelectorAll('.footer button .v-btn__content > span')];
            const rtl = document.documentElement.dir === 'rtl';
            const icons = labels.map(l => rect(l.parentElement.querySelector('.v-image')));
            return (rtl || (logo.width > 0 && controls && logo.right <= controls.left)) &&
                icons.every(icon => Math.abs(icon.left - icons[0].left) < 1) &&
                labels.length === 3 && labels.every(label => {
                    const icon = rect(label.parentElement.querySelector('.v-image'));
                    return icon.width > 0 && (rtl ? icon.left > rect(label).right : icon.right < rect(label).left);
                });
        """))
        direction="rtl" if lang=="ar" else "ltr"
        wait.until(lambda _:find("html").get_attribute("lang")==lang)
        assert find("html").get_attribute("dir")==direction
        assert "v-application--is-"+direction in find(".v-application").get_attribute("class"),find(".v-application").get_attribute("class")
        assert b.execute_script("return document.documentElement.scrollWidth<=innerWidth+1")
    try:
        b.get("http://localhost:8080")
        find("input")
        assert b.execute_script("return document.fonts.ready.then(()=>document.fonts.check('16px Behiej'))")
        if edge:time.sleep(.6);b.save_screenshot("outputs/original-home.png")
        check("ar")
        language("en")
        assert "500+" in find("body").text and "3M+" in find("body").text
        b.refresh()
        find("input")
        check("en")
        if edge:time.sleep(.6);b.save_screenshot("outputs/english-home.png")
        click("a[href='/login']")
        click("a[href='/register']")
        wait.until(lambda _:len(b.find_elements("css selector","form input"))==6)
        click("button[type=submit]")
        wait.until(lambda _: "required" in find("body").text)
        language("ar")
        wait.until(lambda _: "مطلوب" in find("body").text)
        pwd=uuid.uuid4().hex
        for el,val in zip(b.find_elements("css selector","form input"),["Test","Reader",uuid.uuid4().hex+"@example.com","123",pwd,pwd]):
            el.send_keys(val)
        click("button[type=submit]")
        find("a[href*='specific/article']")
        find("input").send_keys("digital transformation",Keys.ENTER)
        click("[id='core-0']")
        find("#spt")
        language("en")
        assert "Journal" in find("body").text
        b.back()
        find("[id='core-0']")
        b.back()
        click("a[href*='specific/article']")
        find("textarea").send_keys("Éthique & énergie. <em>x</em>")
        language("ar")
        assert "énergie" in find("textarea").get_attribute("value")
        click(".container button.v-btn")
        term=find("#spt sr d")
        assert "طاقة" in find("#spt").get_attribute("textContent")
        assert not b.find_elements("css selector","#spt em")
        assert "<em>x</em>" in find("#spt").get_attribute("textContent")
        from selenium.webdriver import ActionChains
        ActionChains(b).move_to_element(find("#spt sr")).perform()
        wait.until(lambda _:term.is_displayed())
        if edge:time.sleep(.6);b.save_screenshot("outputs/original-reader.png")
        assert find("#spt").value_of_css_property("direction")=="ltr"
        b.execute_cdp_cmd("Emulation.setDeviceMetricsOverride",{"width":390,"height":844,"deviceScaleFactor":1,"mobile":True})
        wait.until(lambda _:find(".hidden-md-and-up button").is_displayed())
        check("ar")
        click(".hidden-md-and-up button")
        time.sleep(.4)
        wait.until(lambda _:b.find_element("xpath","//aside//*[normalize-space(text())='English']")).click()
        check("en")
        assert "Your article" in find("body").text
        b.get("http://localhost:8080")
        find("input")
        check("en")
        if edge:time.sleep(.6);b.save_screenshot("outputs/english-mobile.png")
        click(".hidden-md-and-up button")
        time.sleep(.4)
        wait.until(lambda _:b.find_element("xpath","//aside//*[normalize-space(text())='العربية']")).click()
        check("ar")
        assert "٥٠٠+" in find("body").text
        print("Bilingual UI passed")
    except Exception:
        print(b.current_url,find("body").text[:300])
        raise
