(function () {
  "use strict";

  document.documentElement.classList.add("has-js");

  var config = window.SITE_CONFIG || {};

  // 1. Hydrate config-driven UI elements
  function applySiteConfig() {
    var brandTitle = document.getElementById("brand-title");
    var brandSub = document.getElementById("brand-sub");
    if (brandTitle && config.brandName) brandTitle.textContent = config.brandName;
    if (brandSub && config.brandSub) brandSub.textContent = config.brandSub;

    var progressWrap = document.getElementById("class-progress");
    if (progressWrap && config.classStatus && config.classStatus.showProgress) {
      var cur = Number(config.classStatus.currentRegistered) || 0;
      var target = Number(config.classStatus.targetStudents) || 6;
      var pct = Math.max(0, Math.min(100, Math.round((cur / target) * 100)));
      progressWrap.hidden = false;
      var countEl = document.getElementById("class-progress-count");
      var fillEl = document.getElementById("class-progress-fill");
      if (countEl) countEl.textContent = cur + "/" + target + " học viên giữ chỗ";
      if (fillEl) fillEl.style.width = pct + "%";
    }

    if (config.instructor) {
      var inst = config.instructor;
      var instName = document.getElementById("instructor-name");
      var instRole = document.getElementById("instructor-role");
      var instPhotoWrap = document.getElementById("instructor-photo-wrap");
      var instPhoto = document.getElementById("instructor-photo");
      var instParagraphs = document.getElementById("instructor-paragraphs");
      var instDetails = document.getElementById("instructor-details");

      if (instName && inst.name) instName.textContent = inst.name;
      if (instRole && inst.role) instRole.textContent = inst.role;

      if (instPhoto && inst.photoUrl) {
        instPhoto.src = inst.photoUrl;
        instPhoto.alt = inst.name ? "Chân dung " + inst.name : "Chân dung người hướng dẫn";
        instPhoto.hidden = false;
        if (instPhotoWrap) {
          var seal = instPhotoWrap.querySelector(".instructor-seal");
          if (seal) seal.hidden = true;
        }
      }

      if (instParagraphs && Array.isArray(inst.paragraphs) && inst.paragraphs.length > 0) {
        instParagraphs.innerHTML = "";
        inst.paragraphs.forEach(function (text) {
          var p = document.createElement("p");
          p.innerHTML = text;
          instParagraphs.appendChild(p);
        });
      }

      if (instDetails && Array.isArray(inst.details) && inst.details.length > 0) {
        instDetails.innerHTML = "";
        inst.details.forEach(function (item) {
          var row = document.createElement("div");
          row.className = "instructor-meta-row";
          var dt = document.createElement("dt");
          dt.textContent = item.label || "";
          var dd = document.createElement("dd");
          dd.textContent = item.value || "";
          row.appendChild(dt);
          row.appendChild(dd);
          instDetails.appendChild(row);
        });
      }
    }

    var instructorContacts = document.getElementById("instructor-contacts");
    if (instructorContacts && config.contact) {
      var contactMap = [
        { key: "facebook", url: config.contact.facebookUrl, label: "Facebook", external: true },
        { key: "instagram", url: config.contact.instagramUrl, label: "Instagram", external: true },
        { key: "zalo", url: config.contact.zaloUrl, label: "Zalo", external: true },
        {
          key: "phone",
          url: config.contact.phoneDisplay ? "tel:" + config.contact.phoneDisplay.replace(/\s+/g, "") : "",
          label: config.contact.phoneDisplay ? "SĐT: " + config.contact.phoneDisplay : "SĐT: Đang cập nhật",
          external: false
        }
      ];

      contactMap.forEach(function (item) {
        var chip = instructorContacts.querySelector('[data-contact="' + item.key + '"]');
        if (!chip) return;
        var textEl = chip.querySelector(".contact-chip-text");
        if (textEl) textEl.textContent = item.label;

        if (item.url) {
          chip.setAttribute("href", item.url);
          chip.classList.remove("is-placeholder");
          chip.classList.add("is-active");
          chip.removeAttribute("aria-disabled");
          if (item.external) {
            chip.target = "_blank";
            chip.rel = "noopener noreferrer";
          } else {
            chip.removeAttribute("target");
            chip.removeAttribute("rel");
          }
        } else {
          chip.removeAttribute("href");
          chip.classList.remove("is-active");
          chip.classList.add("is-placeholder");
          chip.setAttribute("aria-disabled", "true");
        }
      });
    }

    var contactBox = document.getElementById("contact-channels");
    if (contactBox && config.contact) {
      var links = [];
      if (config.contact.facebookUrl) {
        links.push({ label: "Facebook", href: config.contact.facebookUrl, external: true });
      }
      if (config.contact.instagramUrl) {
        links.push({ label: "Instagram", href: config.contact.instagramUrl, external: true });
      }
      if (config.contact.zaloUrl) {
        links.push({ label: "Nhắn qua Zalo", href: config.contact.zaloUrl, external: true });
      }
      if (config.contact.messengerUrl) {
        links.push({ label: "Nhắn Messenger", href: config.contact.messengerUrl, external: true });
      }
      if (config.contact.email) {
        links.push({ label: "Email: " + config.contact.email, href: "mailto:" + config.contact.email, external: false });
      }
      if (config.contact.phoneDisplay) {
        links.push({
          label: "SĐT: " + config.contact.phoneDisplay,
          href: "tel:" + config.contact.phoneDisplay.replace(/\s+/g, ""),
          external: false
        });
      }
      if (links.length > 0) {
        contactBox.hidden = false;
        contactBox.innerHTML = "";
        links.forEach(function (item) {
          var a = document.createElement("a");
          a.className = "btn btn-secondary btn-sm";
          a.href = item.href;
          a.textContent = item.label;
          if (item.external) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
          }
          contactBox.appendChild(a);
        });
      }
    }
  }

  // 2. Mobile navigation drawer
  function initNavigation() {
    var toggle = document.getElementById("menu-toggle");
    var navLinks = document.getElementById("nav-links");
    if (!toggle || !navLinks) return;

    toggle.addEventListener("click", function () {
      var isOpen = navLinks.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Scroll reveal (progressive enhancement)
  function initScrollReveal() {
    var targets = document.querySelectorAll(".js-reveal");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-revealed");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  // 4. Registration form handling (Offline-safe + Formspree / Web3Forms / Google Form)
  function initRegistrationForm() {
    var form = document.getElementById("register-form");
    if (!form) return;

    var nameInput = document.getElementById("reg-name");
    var ageInput = document.getElementById("reg-age");
    var contactInput = document.getElementById("reg-contact");
    var ogsInput = document.getElementById("reg-ogs");
    var noteInput = document.getElementById("reg-note");
    var statusBox = document.getElementById("form-status");
    var submitBtn = document.getElementById("reg-submit");

    var nameErr = document.getElementById("err-name");
    var ageErr = document.getElementById("err-age");
    var contactErr = document.getElementById("err-contact");

    function clearErrors() {
      [nameErr, ageErr, contactErr].forEach(function (el) {
        if (el) el.textContent = "";
      });
    }

    function buildSummaryText(data) {
      return [
        "ĐĂNG KÝ KHÓA HỌC CỜ VÂY NHẬP MÔN (12 BUỔI)",
        "- Họ tên: " + data.name,
        "- Nhóm tuổi: " + data.ageGroup,
        "- Liên hệ (Zalo/SĐT/Email): " + data.contact,
        "- Tài khoản OGS: " + (data.ogsAccount || "Chưa tạo / Bổ sung sau"),
        "- Ghi chú: " + (data.note || "Không có"),
        "- Mức học phí đăng ký: 900.000đ (Ưu đãi khóa đầu tiên — giảm 50%)"
      ].join("\n");
    }

    function showStatus(type, titleHtml, summaryText, footerNote) {
      if (!statusBox) return;
      statusBox.className = "form-status is-visible form-status--" + type;
      statusBox.innerHTML = "";

      var titleDiv = document.createElement("div");
      titleDiv.innerHTML = titleHtml;
      statusBox.appendChild(titleDiv);

      if (summaryText) {
        var pre = document.createElement("div");
        pre.className = "summary-box";
        pre.textContent = summaryText;
        statusBox.appendChild(pre);

        var actions = document.createElement("div");
        actions.className = "status-actions";

        var copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn btn-secondary btn-sm";
        copyBtn.textContent = "Sao chép tin nhắn đăng ký";
        copyBtn.addEventListener("click", function () {
          copyToClipboard(summaryText, copyBtn);
        });
        actions.appendChild(copyBtn);
        statusBox.appendChild(actions);
      }

      if (footerNote) {
        var noteP = document.createElement("p");
        noteP.style.marginTop = "10px";
        noteP.style.marginBottom = "0";
        noteP.style.fontSize = "0.82rem";
        noteP.textContent = footerNote;
        statusBox.appendChild(noteP);
      }
    }

    function copyToClipboard(text, buttonEl) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () {
            buttonEl.textContent = "Đã sao chép!";
            setTimeout(function () {
              buttonEl.textContent = "Sao chép tin nhắn đăng ký";
            }, 2200);
          },
          function () {
            fallbackCopy(text, buttonEl);
          }
        );
      } else {
        fallbackCopy(text, buttonEl);
      }
    }

    function fallbackCopy(text, buttonEl) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        buttonEl.textContent = "Đã sao chép!";
      } catch (e) {
        buttonEl.textContent = "Hãy bôi đen và Ctrl+C";
      }
      document.body.removeChild(ta);
    }

    function saveLocalDemo(data) {
      try {
        var key = "covay_offline_registrations";
        var existing = JSON.parse(localStorage.getItem(key) || "[]");
        existing.push(Object.assign({ createdAt: new Date().toISOString() }, data));
        localStorage.setItem(key, JSON.stringify(existing));
      } catch (err) {
        // Ignore storage errors in private browsing
      }
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      clearErrors();

      var data = {
        name: (nameInput.value || "").trim(),
        ageGroup: (ageInput.value || "").trim(),
        contact: (contactInput.value || "").trim(),
        ogsAccount: ogsInput ? (ogsInput.value || "").trim() : "",
        note: (noteInput.value || "").trim()
      };

      var hasError = false;
      if (data.name.length < 2) {
        if (nameErr) nameErr.textContent = "Vui lòng nhập họ tên của bạn.";
        hasError = true;
      }
      if (!data.ageGroup) {
        if (ageErr) ageErr.textContent = "Vui lòng chọn nhóm độ tuổi (từ 15 tuổi trở lên).";
        hasError = true;
      }
      if (data.contact.length < 5) {
        if (contactErr) contactErr.textContent = "Vui lòng nhập SĐT, Zalo hoặc Email để nhận thông báo lịch khai giảng.";
        hasError = true;
      }
      if (hasError) return;

      var summary = buildSummaryText(data);
      var reg = config.registration || {};
      var mode = reg.mode || "offline-demo";

      if (mode === "google-form" && reg.googleFormUrl) {
        window.open(reg.googleFormUrl, "_blank", "noopener,noreferrer");
        showStatus(
          "info",
          "<strong>Đã mở biểu mẫu Google Form trong thẻ mới.</strong> Bạn có thể sao chép nhanh thông tin dưới đây để dán vào biểu mẫu:",
          summary
        );
        return;
      }

      if (mode === "formspree" && reg.formspreeEndpoint) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Đang gửi đăng ký...";
        fetch(reg.formspreeEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: data.name,
            ageGroup: data.ageGroup,
            contact: data.contact,
            ogsAccount: data.ogsAccount,
            note: data.note,
            course: "Cờ Vây Nhập Môn 12 buổi (Ưu đãi khóa đầu tiên — 900.000đ)"
          })
        })
          .then(function (res) {
            if (!res.ok) throw new Error("HTTP " + res.status);
            showStatus(
              "success",
              "<strong>Đăng ký giữ chỗ thành công!</strong> Ban tổ chức sẽ liên hệ xác nhận và thông báo ngay khi lớp đủ 6 học viên.",
              summary
            );
            form.reset();
          })
          .catch(function () {
            showStatus(
              "error",
              "<strong>Không thể gửi tự động lúc này</strong> (có thể do mất kết nối). Bạn vui lòng sao chép nội dung bên dưới và gửi trực tiếp qua kênh liên hệ của lớp:",
              summary
            );
          })
          .finally(function () {
            submitBtn.disabled = false;
            submitBtn.textContent = "Giữ chỗ ưu đãi 50%";
          });
        return;
      }

      if (mode === "web3forms" && reg.web3formsAccessKey) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Đang gửi đăng ký...";
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: reg.web3formsAccessKey,
            subject: "Đăng ký mới — Cờ Vây Nhập Môn: " + data.name,
            name: data.name,
            ageGroup: data.ageGroup,
            contact: data.contact,
            ogsAccount: data.ogsAccount,
            note: data.note
          })
        })
          .then(function (res) {
            return res.json();
          })
          .then(function (json) {
            if (!json.success) throw new Error("Submit failed");
            showStatus(
              "success",
              "<strong>Đăng ký giữ chỗ thành công!</strong> Ban tổ chức sẽ liên hệ xác nhận và thông báo ngay khi lớp đủ 6 học viên.",
              summary
            );
            form.reset();
          })
          .catch(function () {
            showStatus(
              "error",
              "<strong>Không thể gửi tự động lúc này.</strong> Bạn vui lòng sao chép thông tin bên dưới và gửi trực tiếp cho ban tổ chức:",
              summary
            );
          })
          .finally(function () {
            submitBtn.disabled = false;
            submitBtn.textContent = "Giữ chỗ ưu đãi 50%";
          });
        return;
      }

      // Default: offline-demo mode
      saveLocalDemo(data);
      showStatus(
        "info",
        "<strong>Đã ghi nhận thông tin giữ chỗ (chế độ xem trước Offline)!</strong>",
        summary,
        "Lưu ý cho chủ trang: Trang đang chạy ở chế độ offline-demo (dữ liệu lưu tạm trong trình duyệt). Khi đưa lên web, mở file js/config.js để gắn Web3Forms, Formspree hoặc Google Form miễn phí."
      );
    });
  }

  // 5. Cinematic reading progress bar
  function initScrollProgress() {
    var bar = document.getElementById("scroll-progress");
    if (!bar) return;

    function updateProgress() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      var pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
      bar.style.width = pct.toFixed(2) + "%";
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  // 6. Dark / Light theme toggle with localStorage persistence
  function initThemeToggle() {
    var toggleBtn = document.getElementById("theme-toggle");
    var labelEl = document.getElementById("theme-toggle-label");
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (!toggleBtn) return;

    function applyTheme(theme, persist) {
      var isLight = theme === "light";
      if (isLight) {
        document.documentElement.setAttribute("data-theme", "light");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      toggleBtn.setAttribute("aria-pressed", String(isLight));
      toggleBtn.setAttribute("aria-label", isLight ? "Chuyển sang giao diện tối" : "Chuyển sang giao diện sáng");
      if (labelEl) labelEl.textContent = isLight ? "Tối" : "Sáng";
      if (themeMeta) themeMeta.setAttribute("content", isLight ? "#FAF7F2" : "#0D0C0B");

      if (persist) {
        try {
          localStorage.setItem("covay_theme", isLight ? "light" : "dark");
        } catch (err) {
          // Ignore storage errors in restricted environments
        }
      }
    }

    var current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    applyTheme(current, false);

    toggleBtn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next, true);
    });
  }

  applySiteConfig();
  initThemeToggle();
  initNavigation();
  initScrollReveal();
  initScrollProgress();
  initRegistrationForm();
})();
