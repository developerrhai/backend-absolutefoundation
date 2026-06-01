/* const FormData = require("form-data");
const fetch    = require("node-fetch");
const fs       = require("fs");
const path     = require("path");

const APPKEY  = "f67908d5-5aa9-49d9-8c56-9572272ea6d0";
const AUTHKEY = "ppIYRYOlXVAd41QhiCDu6scku4jfJG0vTVBuLpsj395dXCT8wj";

exports.sendReport = async (req, res) => {
  const {
    phone,
    studentName,
    className,
    examination,
    examDate,
    marks,
    totalMarks,
    performance,
  } = req.body;

  if (!phone || !studentName) {
    return res.status(400).json({
      success: false,
      message: "phone and studentName are required",
    });
  }

  try {
    // Clean phone — add India +91 if missing
    let cleaned = phone.replace(/[\s\-().+]/g, "");
    if (!cleaned.startsWith("91")) cleaned = "91" + cleaned;

    const formData = new FormData();	
    formData.append("appkey",      APPKEY);
    formData.append("authkey",     AUTHKEY);
    formData.append("to",          cleaned);
    formData.append("template_id", "marks_update");
    formData.append("language",    "en");

    // marks_update template variables:
    // 📈 {{1}} - Weekly Test Report
    formData.append("variables[{1}]", studentName);
    // 👨‍🎓 Student Name: {{2}}
    formData.append("variables[{2}]", studentName);
    // 🏫 Class: {{3}}
    formData.append("variables[{3}]", className   || "N/A");
    // 📝 Test: {{4}}
    formData.append("variables[{4}]", examination || "Weekly Test");
    // 📅 Date: {{5}}
    formData.append("variables[{5}]", examDate    || new Date().toLocaleDateString("en-IN"));
    // 📊 Marks: {{6}} / {{7}}
    formData.append("variables[{6}]", String(marks      ?? 0));
    formData.append("variables[{7}]", String(totalMarks ?? 100));
    // ⭐ Performance: {{8}}
    formData.append("variables[{8}]", performance || "N/A");

    const response = await fetch("https://api.rhaitech.online/api/create-message", {
      method:  "POST",
      body:    formData,
      headers: formData.getHeaders(),
    });

    const text = await response.text();
    let json;
    try { json = JSON.parse(text); }
    catch { json = { raw: text }; }

    console.log(`📱 WhatsApp → ${cleaned} | status: ${response.status} |`, json);

   // if (response.ok if (response.ok && (json?.status === "success" || json?.success === true)) {if (response.ok && (json?.status === "success" || json?.success === true)) { (json?.status === "success" || json?.success === true || json?.data?.message_status === "Success")) {
    //  return res.json({ success: true, message: "Message sent", data: json });
  //  }

   // return res.status(200).json({
   //   success: false,
   //   message: json?.message || json?.raw || "RhaiTech API error",
   //   data: json,
  //  });
// Success response handling
if (
	  response.ok &&
  (
    json?.status === "success" ||
    json?.status === true ||
    json?.success === true ||
    json?.data?.message_status === "Success" || json?.message?.toLowerCase().includes("sent")
  )
) {

  return res.status(200).json({
    success: true,
    message: "Message sent successfully",
    data: json,
  });
}

// Failed response
return res.status(200).json({
  success: false,
  message: json?.message || json?.raw || "WhatsApp API error",
  data: json,
});



  } catch (err) {
    console.error("❌ WhatsApp error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};*/



// ── Upload invoice image ───────────────────────────────────────

// ── Send invoice via WhatsApp (recift template) ────────────────
/* exports.sendInvoice = async (req, res) => {
  const { phone, studentName, amountPaid, balance, imageUrl } = req.body;

  if (!phone || !studentName) {
    return res.status(400).json({ success: false, message: "phone and studentName are required" });
  }

  try {
    let cleaned = phone.replace(/[\s\-().+]/g, "");
    if (!cleaned.startsWith("91")) cleaned = "91" + cleaned;

    const formData = new FormData();
    formData.append("appkey",      APPKEY);
    formData.append("authkey",     AUTHKEY);
    formData.append("to",          cleaned);
    formData.append("template_id", "recift");
    formData.append("language",    "en");

    // Template variables
    // {{1}} = Student Name
    // {{2}} = Amount Paid
    // {{3}} = Balance
    formData.append("variables[{1}]", studentName);
    formData.append("variables[{2}]", String(amountPaid ?? 0));
    formData.append("variables[{3}]", String(balance    ?? 0));

    // Send the generated invoice image as file header
    if (imageUrl) {
      formData.append("file", imageUrl);
    }

    const response = await fetch("https://api.rhaitech.online/api/create-message", {
      method: "POST", body: formData, headers: formData.getHeaders(),
    });

    const text = await response.text();
    let json;
    try { json = JSON.parse(text); } catch { json = { raw: text }; }
    console.log(`📱 Invoice WhatsApp → ${cleaned} | ${response.status} |`, json);
    if (response.ok && (json?.status === "success" || json?.success === true || json?.data?.message_status === "Success")) {
      return res.json({ success: true, message: "Invoice sent", data: json });
    }
    return res.status(200).json({ success: false, message: json?.message || json?.raw || "API error", data: json });

  } catch (err) {
    console.error("❌ sendInvoice error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
}; */




const FormData = require("form-data");
const fetch    = require("node-fetch");
const fs       = require("fs");
const path     = require("path");

const APPKEY  = "f67908d5-5aa9-49d9-8c56-9572272ea6d0";
const AUTHKEY = "ppIYRYOlXVAd41QhiCDu6scku4jfJG0vTVBuLpsj395dXCT8wj";

// ── Send marks report ──────────────────────────────────────────
exports.sendReport = async (req, res) => {
  const {
    phone, studentName, className,
    examination, examDate, marks, totalMarks, performance,
  } = req.body;

  if (!phone || !studentName) {
    return res.status(400).json({ success: false, message: "phone and studentName are required" });
  }

  try {
    let cleaned = phone.replace(/[\s\-().+]/g, "");
    if (!cleaned.startsWith("91")) cleaned = "91" + cleaned;

    const formData = new FormData();
    formData.append("appkey",      APPKEY);
    formData.append("authkey",     AUTHKEY);
    formData.append("to",          cleaned);
    formData.append("template_id", "marks_update");
    formData.append("language",    "en");
    formData.append("variables[{1}]", studentName);
    formData.append("variables[{2}]", studentName);
    formData.append("variables[{3}]", className   || "N/A");
    formData.append("variables[{4}]", examination || "Weekly Test");
    formData.append("variables[{5}]", examDate    || new Date().toLocaleDateString("en-IN"));
    formData.append("variables[{6}]", String(marks      ?? 0));
    formData.append("variables[{7}]", String(totalMarks ?? 100));
    formData.append("variables[{8}]", performance || "N/A");

    const response = await fetch("https://api.rhaitech.online/api/create-message", {
      method: "POST", body: formData, headers: formData.getHeaders(),
    });

    const text = await response.text();
    let json;
    try { json = JSON.parse(text); } catch { json = { raw: text }; }

    console.log(`📱 Marks WhatsApp → ${cleaned} | ${response.status} |`, json);

    if (
      response.ok && (
        json?.status === "success" ||
        json?.success === true ||
        json?.data?.message_status === "Success" || json?.message?.toLowerCase().includes("sent")
      )
    ) {
      return res.json({ success: true, message: "Message sent", data: json });
    }

    return res.status(200).json({
      success: false,
      message: json?.message || json?.raw || "WhatsApp API error",
      data: json,
    });

  } catch (err) {
    console.error("❌ sendReport error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ── Upload invoice image ───────────────────────────────────────
exports.uploadInvoiceImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }
    const publicUrl = `https://dnyansagarclasses.rhaitech.online/invoices/${req.file.filename}`;
   // const publicUrl = `${process.env.BACKEND_URL}/invoices/${req.file.filename}`;
    console.log("📎 Invoice image uploaded:", publicUrl);
    return res.json({ success: true, url: publicUrl });
  } catch (err) {
    console.error("❌ Upload error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ── Send invoice via WhatsApp (recift template) ────────────────
exports.sendInvoice = async (req, res) => {
  const { phone, studentName, amountPaid, balance, imageUrl } = req.body;

  if (!phone || !studentName) {
    return res.status(400).json({ success: false, message: "phone and studentName are required" });
  }

  try {
    let cleaned = phone.replace(/[\s\-().+]/g, "");
    if (!cleaned.startsWith("91")) cleaned = "91" + cleaned;

    const formData = new FormData();
    formData.append("appkey",      APPKEY);
    formData.append("authkey",     AUTHKEY);
    formData.append("to",          cleaned);
    formData.append("template_id", "recift");
    formData.append("language",    "en");
    formData.append("variables[{1}]", studentName);
    formData.append("variables[{2}]", String(amountPaid ?? 0));
    formData.append("variables[{3}]", String(balance    ?? 0));

    if (imageUrl) {
      formData.append("file", imageUrl);
    }

    const response = await fetch("https://api.rhaitech.online/api/create-message", {
      method: "POST", body: formData, headers: formData.getHeaders(),
    });

    const text = await response.text();
    let json;
    try { json = JSON.parse(text); } catch { json = { raw: text }; }


    if (
      response.ok && (
        json?.status === "success" ||
        json?.success === true ||
        json?.data?.message_status === "Success" || json?.message?.toLowerCase().includes("sent")
      )
    ) {
      return res.json({ success: true, message: "Invoice sent", data: json });
    }

    return res.status(200).json({
      success: false,
      message: json?.message || json?.raw || "API error",
      data: json,
    });

  } catch (err) {
    console.error("❌ sendInvoice error:", err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
};
