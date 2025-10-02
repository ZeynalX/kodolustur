document.getElementById('generate-btn').addEventListener('click', function() {
    
    // Haftanın günlerini bir dizi içinde tanımlıyoruz
    const days = ['pazartesi', 'sali', 'carsamba', 'persembe', 'cuma'];
    
    // JSON nesnesini oluşturmak için boş bir obje yaratıyoruz
    const schedule = {};

    // Her bir gün için döngü başlatıyoruz
    days.forEach(day => {
        // O günün derslerini tutacak boş bir dizi oluşturuyoruz
        const dailyClasses = [];
        
        // 1'den 8'e kadar her bir ders saati için döngü
        for (let i = 1; i <= 8; i++) {
            // İlgili input kutusunun ID'sini oluşturuyoruz (örn: "pazartesi-1")
            const inputId = `${day}-${i}`;
            // ID'yi kullanarak input elemanını buluyoruz
            const inputElement = document.getElementById(inputId);
            // Input'un içindeki değeri alıyoruz, eğer boşsa boş string "" olarak kalsın
            const lesson = inputElement.value || "";
            // Ders adını o günün dersleri dizisine ekliyoruz
            dailyClasses.push(lesson);
        }
        
        // Gün dizisini ana schedule objesine ekliyoruz (örn: schedule['pazartesi'] = [...])
        schedule[day] = dailyClasses;
    });

    // JavaScript objesini okunabilir (girintili) bir JSON metnine dönüştürüyoruz
    const jsonString = JSON.stringify(schedule, null, 2);

    // Oluşturulan JSON'u ekrandaki <pre> etiketinde gösteriyoruz
    document.getElementById('json-output').textContent = jsonString;

    // JSON dosyasını indirme fonksiyonunu çağırıyoruz
    downloadJson(jsonString, 'ders-programi.json');
});

function downloadJson(content, fileName) {
    // İndirme işlemi için bir "Blob" nesnesi oluşturuyoruz
    const blob = new Blob([content], { type: 'application/json' });
    
    // Tarayıcıda geçici bir URL oluşturuyoruz
    const url = URL.createObjectURL(blob);
    
    // Geçici bir link (<a>) elemanı yaratıyoruz
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName; // İndirilecek dosyanın adını belirliyoruz
    
    // Linki body'e ekleyip tıklama işlemini simüle ediyoruz
    document.body.appendChild(a);
    a.click();
    
    // İndirme bittikten sonra oluşturduğumuz geçici elemanları temizliyoruz
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
