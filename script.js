document.getElementById("resumeFile").addEventListener("change", async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = async function () {
        const typedarray = new Uint8Array(this.result);

        const pdf = await pdfjsLib.getDocument({ data: typedarray }).promise;

        let resumeText = "";

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();

            resumeText += content.items.map(item => item.str).join(" ");
            resumeText += "\n";
        }

        document.getElementById("resumeText").value = resumeText;
    };

    reader.readAsArrayBuffer(file);
});