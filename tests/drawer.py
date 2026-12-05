import os
from selenium import webdriver
from selenium.webdriver.support.ui import WebDriverWait

edge = os.getenv("EDGE")
options = webdriver.EdgeOptions() if edge else webdriver.ChromeOptions()
options.add_argument("--headless=new")
with (webdriver.Edge if edge else webdriver.Chrome)(options=options) as b:
    wait = WebDriverWait(b, 5)
    js = b.execute_script
    b.execute_cdp_cmd("Page.addScriptToEvaluateOnNewDocument", {"source": """
        window.violations = [];
        document.addEventListener('securitypolicyviolation', e =>
            violations.push([e.effectiveDirective,e.blockedURI]));
    """})
    b.get("http://localhost:8080")
    for width,height in [(768,1024),(390,844)]:
        b.execute_cdp_cmd("Emulation.setDeviceMetricsOverride", {
            "width":width,"height":height,"deviceScaleFactor":1,"mobile":True})
        for lang in ["en","ar"]:
            js("localStorage.lang=arguments[0]",lang)
            b.get("http://localhost:8080")
            wait.until(lambda _: b.find_element("id","reports"))
            js("document.getElementById('reports').scrollIntoView({behavior:'instant'})")
            assert js("return scrollY > 300")
            b.find_element("css selector","#nav .hidden-md-and-up button").click()
            wait.until(lambda _: js("return document.querySelector('aside').classList.contains('v-navigation-drawer--open')"))
            print(width, lang, js("return {top:document.querySelector('aside a').getBoundingClientRect().top, violations}"))
            wait.until(lambda _: js("""
                const items=[...document.querySelectorAll('aside .v-list-item')];
                return items.length===6 && items.every(el=>{
                    const r=el.getBoundingClientRect();
                    return r.top>=0 && r.bottom<=innerHeight && r.left>=0 && r.right<=innerWidth &&
                        el.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
                });
            """))
            if edge and width==768 and lang=="en":
                b.save_screenshot("outputs/tablet-menu.png")
            b.find_element("css selector","aside a[href='/login']").click()
            wait.until(lambda _: b.current_url.endswith("/login") and
                "v-navigation-drawer--open" not in b.find_element("tag name","aside").get_attribute("class"))
            assert not js("return violations"), js("return violations")
