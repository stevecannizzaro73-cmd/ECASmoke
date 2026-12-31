// Online version only: the page runs in a frame that blocks direct downloads and printing.
// Files go through the host's save prompt, and the report is saved as a printable HTML file.
{
  const blobs = new Map();
  const downloads = window.claude?.use ? window.claude.use("downloads").catch(() => null) : Promise.resolve(null);

  const createObjectURL = URL.createObjectURL.bind(URL);
  const revokeObjectURL = URL.revokeObjectURL.bind(URL);
  URL.createObjectURL = object => {
    const url = createObjectURL(object);
    blobs.set(url, object);
    return url;
  };
  URL.revokeObjectURL = url => {
    blobs.delete(url);
    revokeObjectURL(url);
  };

  let timer;
  const notify = text => {
    let box = document.getElementById("web-notice");
    if (!box) {
      box = document.createElement("div");
      box.id = "web-notice";
      box.setAttribute("role", "status");
      box.style.cssText = "position:fixed;left:50%;bottom:104px;transform:translateX(-50%);z-index:1000;max-width:min(520px,calc(100vw - 32px));padding:12px 16px;border-radius:8px;background:#222;color:#fff;font:14px/1.45 Inter,Arial,sans-serif";
      document.body.append(box);
    }
    box.textContent = text;
    box.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { box.hidden = true; }, 9000);
  };

  const save = async (filename, data, done) => {
    try {
      const api = await downloads;
      if (!api) throw { code: "unavailable" };
      await api.save({ filename, data });
      if (done) notify(done);
    } catch (error) {
      notify(error?.code === "declined" ? "Le fichier n’a pas été enregistré." :
        error?.code === "rate_limited" ? "Une demande d’enregistrement est déjà ouverte. Réessaie dans un instant." :
        "Le fichier n’a pas été enregistré : l’enregistrement n’est pas disponible ici. Ouvre la page dans un navigateur, connecté à ton compte Claude.");
    }
  };

  const click = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    const blob = this.download && blobs.get(this.href);
    if (blob) save(this.download, blob);
    else click.call(this);
  };

  window.print = () => {
    const report = document.querySelector(".exercise-report article")?.cloneNode(true);
    if (!report) return;
    report.querySelectorAll("[contenteditable]").forEach(item => item.removeAttribute("contenteditable"));
    const page = document.implementation.createHTMLDocument(document.title);
    page.documentElement.lang = "fr";
    const charset = page.createElement("meta");
    charset.setAttribute("charset", "utf-8");
    const style = page.createElement("style");
    style.textContent = document.querySelector("style").textContent + "\nhtml,body{height:auto;overflow:visible}.exercise-report{position:static}";
    page.head.prepend(charset);
    page.head.append(style);
    const section = page.createElement("section");
    section.className = "exercise-report";
    section.append(page.importNode(report, true));
    page.body.append(section);
    save("ECASMOKE-debriefing.html", "<!doctype html>\n" + page.documentElement.outerHTML,
      "Rapport enregistré. Ouvre le fichier, puis imprime-le ou enregistre-le en PDF depuis ton navigateur.");
  };
}
