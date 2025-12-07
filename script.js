// ==================================================================================
// SCRIPT.JS - FULL-FEATURED, RESPONSIF, DAN PROFESIONAL QUIZ ENGINE
// ==================================================================================

// --- KONTEN SOAL BILINGUAL (50 Soal ACA-GenAI) ---
const quizData = [
    // Tambahkan field 'id_explanation' dan 'en_explanation'
    {
        id: 1,
        id_text: "Apa tujuan utama dari kecerdasan buatan generatif (Generative AI)?",
        en_text: "What is the primary purpose of Generative Artificial Intelligence (GenAI)?",
        id_options: ["Mengklasifikasikan data masukan.", "Menganalisis data besar untuk membuat laporan.", "Menciptakan konten baru dan orisinal (teks, gambar, dll.).", "Memprediksi nilai masa depan berdasarkan tren."],
        en_options: ["To classify input data.", "To analyze big data for reporting.", "To create new and original content (text, images, etc.).", "To predict future values based on trends."],
        correct_answer: "C",
        id_explanation: "GenAI didesain untuk menghasilkan data baru yang menyerupai data pelatihan, berbeda dengan AI diskriminatif yang fokus pada klasifikasi atau prediksi.",
        en_explanation: "GenAI is designed to generate new data resembling the training data, unlike discriminative AI which focuses on classification or prediction.",
    },
    {
        id: 2,
        id_text: "Manakah arsitektur model fondasi (Foundation Model - FM) yang menjadi basis utama Large Language Model (LLM) modern?",
        en_text: "Which foundation model architecture is the main basis for modern Large Language Models (LLMs)?",
        id_options: ["Recurrent Neural Networks (RNN)", "Convolutional Neural Networks (CNN)", "Transformer", "Support Vector Machines (SVM)"],
        en_options: ["Recurrent Neural Networks (RNN)", "Convolutional Neural Networks (CNN)", "Transformer", "Support Vector Machines (SVM)"],
        correct_answer: "C",
        id_explanation: "Arsitektur Transformer, yang diperkenalkan oleh Google pada tahun 2017, dengan mekanisme Self-Attention, adalah fondasi dari hampir semua LLM modern (seperti Qwen, GPT, atau BERT).",
        en_explanation: "The Transformer architecture, introduced by Google in 2017, with its Self-Attention mechanism, is the foundation of almost all modern LLMs (such as Qwen, GPT, or BERT).",
    },
    {
        id: 3,
        id_text: "Bagaimana AI generatif (GenAI) berbeda dari AI tradisional (diskriminatif)?",
        en_text: "How does generative AI (GenAI) differ from traditional (discriminative) AI?",
        id_options: ["GenAI hanya untuk teks, AI tradisional untuk gambar.", "GenAI berfokus pada penciptaan, AI tradisional pada prediksi/klasifikasi.", "GenAI lebih lambat dalam pemrosesan.", "AI tradisional memerlukan data pelatihan yang jauh lebih besar."],
        en_options: ["GenAI is only for text, traditional AI is for images.", "GenAI focuses on creation, traditional AI on prediction/classification.", "GenAI is slower in processing.", "Traditional AI requires much larger training data."],
        correct_answer: "B",
        id_explanation: "AI Diskriminatif (tradisional) mengklasifikasikan data (misalnya, membedakan kucing vs anjing). GenAI menciptakan data baru (misalnya, membuat gambar kucing baru).",
        en_explanation: "Discriminative AI (traditional) classifies data (e.g., distinguishing cat vs. dog). GenAI creates new data (e.g., generating a new cat image).",
    },
    {
        id: 4,
        id_text: "Kasus penggunaan GenAI mana yang paling cocok untuk menghasilkan ilustrasi produk yang belum ada?",
        en_text: "Which GenAI use case is best suited for generating illustrations of non-existent products?",
        id_options: ["Analisis Sentimen (Sentiment Analysis)", "Pengenalan Wajah (Face Recognition)", "Text-to-Image Generation", "Image Classification"],
        en_options: ["Sentiment Analysis", "Face Recognition", "Text-to-Image Generation", "Image Classification"],
        correct_answer: "C",
        id_explanation: "Text-to-Image Generation adalah proses mengubah deskripsi teks (prompt) menjadi gambar visual, ideal untuk konsep produk baru.",
        en_explanation: "Text-to-Image Generation is the process of converting a text description (prompt) into a visual image, ideal for new product concepts.",
    },
    {
        id: 5,
        id_text: "Apa yang dimaksud dengan 'Halusinasi' dalam konteks Large Language Model?",
        en_text: "What is meant by 'Hallucination' in the context of Large Language Models?",
        id_options: ["Model menghasilkan output yang terlalu lambat.", "Model menggunakan sumber daya komputasi yang berlebihan.", "Model menghasilkan informasi yang salah, tidak akurat, atau mengada-ada dengan meyakinkan.", "Model gagal memproses input gambar."],
        en_options: ["The model produces output too slowly.", "The model uses excessive computational resources.", "The model produces convincing false, inaccurate, or fabricated information.", "The model fails to process image input."],
        correct_answer: "C",
        id_explanation: "Halusinasi LLM terjadi ketika model menciptakan fakta atau jawaban yang tampak benar tetapi sebenarnya tidak didukung oleh data pelatihan atau sumber dunia nyata.",
        en_explanation: "LLM Hallucination occurs when the model invents facts or answers that appear correct but are not actually supported by the training data or real-world sources.",
    },
    {
        id: 6,
        id_text: "Menurut Scaling Laws, apa yang akan terjadi jika Anda meningkatkan jumlah parameter model, ukuran dataset, dan daya komputasi?",
        en_text: "According to Scaling Laws, what happens if you increase the number of model parameters, dataset size, and computational power?",
        id_options: ["Kinerja model akan menurun secara signifikan.", "Kinerja model akan meningkat secara terukur dan dapat diprediksi.", "Model akan berhenti bekerja.", "Model hanya bisa dilatih di luar cloud."],
        en_options: ["Model performance will decrease significantly.", "Model performance will increase measurably and predictably.", "The model will stop working.", "The model can only be trained outside the cloud."],
        correct_answer: "B",
        id_explanation: "Scaling Laws menunjukkan bahwa kinerja LLM secara kasar mengikuti pola daya (Power Law) berdasarkan ukuran model, dataset, dan komputasi.",
        en_explanation: "Scaling Laws show that LLM performance roughly follows a Power Law based on model size, dataset, and computation.",
    },
    {
        id: 7,
        id_text: "Apa tujuan utama dari tahap pre-training (pelatihan awal) pada LLM?",
        en_text: "What is the primary purpose of the pre-training stage in an LLM?",
        id_options: ["Menyesuaikan model untuk tugas bisnis tertentu.", "Mengajarkan model tata bahasa, sintaksis, dan pengetahuan umum dunia dari data skala besar.", "Mengurangi ukuran model untuk penerapan yang lebih cepat.", "Mengatur izin keamanan untuk model."],
        en_options: ["To adapt the model for specific business tasks.", "To teach the model general grammar, syntax, and world knowledge from large-scale data.", "To reduce the model size for faster deployment.", "To set security permissions for the model."],
        correct_answer: "B",
        id_explanation: "Pre-training menggunakan data masif untuk membangun pemahaman bahasa dan konteks dasar sebelum model disesuaikan (fine-tuned) untuk tugas spesifik.",
        en_explanation: "Pre-training uses massive data to build basic language and context understanding before the model is fine-tuned for specific tasks.",
    },
    {
        id: 8,
        id_text: "Manakah dari peran berikut yang merupakan fokus utama dari seorang Insinyur AI Generatif (ACA-GenAI)?",
        en_text: "Which of the following roles is the main focus of a Generative AI Engineer (ACA-GenAI)?",
        id_options: ["Mengelola infrastruktur jaringan dan keamanan cloud.", "Mengidentifikasi dan menerapkan solusi AI generatif menggunakan teknologi cloud (Alibaba Cloud).", "Menulis kode firmware perangkat keras.", "Perencanaan anggaran TI tahunan."],
        en_options: ["Managing network infrastructure and cloud security.", "Identifying and implementing generative AI solutions using cloud technology (Alibaba Cloud).", "Writing hardware firmware code.", "Annual IT budget planning."],
        correct_answer: "B",
        id_explanation: "Peran utama Insinyur GenAI adalah menjembatani model fondasi dengan kebutuhan bisnis melalui implementasi praktis di platform cloud.",
        en_explanation: "The primary role of a GenAI Engineer is to bridge foundation models with business needs through practical implementation on cloud platforms.",
    },
    {
        id: 9,
        id_text: "Model fondasi awal mana yang terkenal karena menggunakan dua jaringan neural (Generator dan Diskriminator) yang bersaing untuk menghasilkan gambar realistis?",
        en_text: "Which early foundation model is known for using two competing neural networks (Generator and Discriminator) to produce realistic images?",
        id_options: ["Variational Autoencoders (VAE)", "GANs (Generative Adversarial Networks)", "Transformers", "Random Forest"],
        en_options: ["Variational Autoencoders (VAE)", "GANs (Generative Adversarial Networks)", "Transformers", "Random Forest"],
        correct_answer: "B",
        id_explanation: "GANs adalah model generatif terlama, di mana Generator menciptakan konten dan Diskriminator menilai keasliannya hingga outputnya realistis.",
        en_explanation: "GANs are the oldest generative models, where the Generator creates content and the Discriminator assesses its authenticity until the output is realistic.",
    },
    {
        id: 10,
        id_text: "Mengapa penting bagi Insinyur GenAI untuk memahami aspek etika dan tanggung jawab (Responsible AI)?",
        en_text: "Why is it important for a GenAI Engineer to understand ethical aspects and responsibility (Responsible AI)?",
        id_options: ["Untuk memastikan model selalu menggunakan Qwen.", "Untuk memastikan penerapan model aman dari firewall.", "Untuk memitigasi risiko bias, diskriminasi, atau output yang berbahaya/tidak etis.", "Untuk mempercepat waktu fine-tuning."],
        en_options: ["To ensure the model always uses Qwen.", "To ensure model deployment is safe from firewalls.", "To mitigate the risk of bias, discrimination, or harmful/unethical output.", "To speed up fine-tuning time."],
        correct_answer: "C",
        id_explanation: "Responsible AI sangat penting untuk mencegah kerugian sosial dan hukum yang disebabkan oleh bias data pelatihan atau penggunaan model yang tidak etis.",
        en_explanation: "Responsible AI is crucial to prevent social and legal harms caused by training data bias or unethical model use.",
    },
    // MODUL 2: Prompt Engineering
    {
        id: 11,
        id_text: "Apa yang dimaksud dengan Prompt dalam konteks GenAI?",
        en_text: "What is meant by a Prompt in the context of GenAI?",
        id_options: ["Kumpulan data pelatihan model.", "Kode sumber model.", "Instruksi atau input teks yang diberikan pengguna kepada model.", "Hasil keluaran (output) model."],
        en_options: ["The model's training dataset.", "The model's source code.", "The instruction or text input given by the user to the model.", "The model's output result."],
        correct_answer: "C",
        id_explanation: "Prompt adalah segala bentuk input yang digunakan untuk memandu model generatif menghasilkan output yang diinginkan.",
        en_explanation: "A Prompt is any form of input used to guide a generative model to produce the desired output.",
    },
    {
        id: 12,
        id_text: "Dalam kerangka prompt yang efektif, mengapa Anda harus menentukan Peran (Role) (misalnya, 'Bertindak sebagai ahli pemasaran...')?",
        en_text: "In an effective prompt framework, why should you specify the Role (e.g., 'Act as a marketing expert...')?",
        id_options: ["Untuk membatasi model hanya menjawab 'ya' atau 'tidak'.", "Untuk mengarahkan model pada gaya, nada, dan batasan pengetahuan yang relevan.", "Untuk menghemat biaya komputasi.", "Untuk menentukan bahasa model."],
        en_options: ["To restrict the model to only answering 'yes' or 'no'.", "To direct the model to an appropriate style, tone, and knowledge base.", "To save computing costs.", "To determine the model's language."],
        correct_answer: "B",
        id_explanation: "Peran memberikan persona dan konteks kepada model, meningkatkan kualitas respons agar lebih sesuai dengan keahlian yang diminta.",
        en_explanation: "The Role gives the model a persona and context, improving the quality of the response to align with the requested expertise.",
    },
    {
        id: 13,
        id_text: "Jika Anda hanya memberikan instruksi tanpa memberikan contoh input/output sebelumnya, teknik prompting apa yang Anda gunakan?",
        en_text: "If you only provide instructions without giving previous input/output examples, which prompting technique are you using?",
        id_options: ["Few-Shot Prompting", "Zero-Shot Prompting", "Chain-of-Thought (CoT)", "Iterative Prompting"],
        en_options: ["Few-Shot Prompting", "Zero-Shot Prompting", "Chain-of-Thought (CoT)", "Iterative Prompting"],
        correct_answer: "B",
        id_explanation: "Zero-Shot hanya mengandalkan kemampuan pre-training model. Few-Shot memberikan beberapa contoh (shots) untuk memandu format.",
        en_explanation: "Zero-Shot relies solely on the model's pre-training ability. Few-Shot provides examples (shots) to guide the format.",
    },
    {
        id: 14,
        id_text: "Anda memberikan 3 contoh ringkasan dokumen yang baik sebelum meminta model merangkum dokumen Anda yang ke-4. Ini disebut:",
        en_text: "You provide 3 examples of good document summaries before asking the model to summarize your 4th document. This is called:",
        id_options: ["Few-Shot Prompting", "Zero-Shot Prompting", "RAG", "CoT Prompting"],
        en_options: ["Few-Shot Prompting", "Zero-Shot Prompting", "RAG", "CoT Prompting"],
        correct_answer: "A",
        id_explanation: "Memberikan beberapa contoh (3 contoh = few-shot) dalam prompt membantu model memahami pola dan gaya keluaran yang diinginkan.",
        en_explanation: "Providing several examples (3 examples = few-shot) in the prompt helps the model understand the desired output pattern and style.",
    },
    {
        id: 15,
        id_text: "Teknik Chain-of-Thought (CoT) Prompting paling efektif untuk meningkatkan...",
        en_text: "The Chain-of-Thought (CoT) Prompting technique is most effective for improving...",
        id_options: ["Kecepatan inferensi.", "Kemampuan penalaran (reasoning) model pada tugas matematika atau logika yang kompleks.", "Kualitas gambar yang dihasilkan.", "Keamanan jaringan model."],
        en_options: ["Inference speed.", "The model's reasoning ability on complex mathematical or logical tasks.", "The quality of generated images.", "Model network security."],
        correct_answer: "B",
        id_explanation: "CoT meminta model untuk memecah masalah menjadi langkah-langkah logis, meniru proses berpikir manusia, yang meningkatkan akurasi penalaran.",
        en_explanation: "CoT asks the model to break down problems into logical steps, mimicking human thought, which improves reasoning accuracy.",
    },
    {
        id: 16,
        id_text: "Jika output model GenAI terlalu panjang dan bertele-tele, komponen prompt mana yang harus Anda koreksi atau tambahkan?",
        en_text: "If the GenAI model's output is too long and verbose, which component of the prompt should you correct or add?",
        id_options: ["Role", "Context", "Constraint/Format (misalnya, 'Jawab dalam 3 poin saja')", "Task"],
        en_options: ["Role", "Context", "Constraint/Format (e.g., 'Answer in 3 points only')", "Task"],
        correct_answer: "C",
        id_explanation: "Constraint (batasan) secara eksplisit mengontrol panjang, format, atau struktur keluaran, mencegah model menjadi terlalu verbose.",
        en_explanation: "A Constraint explicitly controls the length, format, or structure of the output, preventing the model from being too verbose.",
    },
    {
        id: 17,
        id_text: "Apa tujuan dari Iterative Prompting?",
        en_text: "What is the purpose of Iterative Prompting?",
        id_options: ["Mempercepat pelatihan model.", "Proses pengujian dan penyempurnaan prompt berdasarkan analisis output sebelumnya.", "Mengubah model fondasi.", "Menghapus data pelatihan."],
        en_options: ["To speed up model training.", "The process of testing and refining the prompt based on analysis of previous output.", "To change the foundation model.", "To delete training data."],
        correct_answer: "B",
        id_explanation: "Iterative Prompting adalah siklus berulang (loop) di mana prompt disesuaikan sedikit demi sedikit hingga output model mencapai kualitas yang diinginkan.",
        en_explanation: "Iterative Prompting is a cyclical loop where the prompt is adjusted incrementally until the model's output reaches the desired quality.",
    },
    {
        id: 18,
        id_text: "Manakah yang merupakan contoh 'Kontekstualisasi' yang baik dalam sebuah prompt?",
        en_text: "Which is an example of good 'Contextualization' in a prompt?",
        id_options: ["'Buatkan ringkasan.'", "'Jawab dengan cepat.'", "'Berdasarkan dokumen kebijakan X, jelaskan prosedur Y.'", "'Gunakan font Times New Roman.'"],
        en_options: ["'Create a summary.'", "'Answer quickly.'", "'Based on policy document X, explain procedure Y.'", "'Use Times New Roman font.'"],
        correct_answer: "C",
        id_explanation: "Kontekstualisasi yang baik memberikan referensi eksternal ('dokumen kebijakan X') sehingga model memiliki dasar faktual yang spesifik untuk menjawab.",
        en_explanation: "Good contextualization provides an external reference ('policy document X') so the model has a specific factual basis for answering.",
    },
    {
        id: 19,
        id_text: "Jika Anda ingin memastikan model memberikan keluaran dalam format Tabel yang terstruktur, ini berkaitan dengan komponen prompt yang mana?",
        en_text: "If you want to ensure the model provides output in a structured Table format, which prompt component does this relate to?",
        id_options: ["Task", "Format", "Role", "Context"],
        en_options: ["Task", "Format", "Role", "Context"],
        correct_answer: "B",
        id_explanation: "Format (atau Struktur Keluaran) mendikte bagaimana hasil akhir harus disajikan (misalnya: JSON, Tabel, Daftar Berpoin).",
        en_explanation: "The Format (or Output Structure) dictates how the final result should be presented (e.g.: JSON, Table, Bulleted List).",
    },
    {
        id: 20,
        id_text: "Untuk meminimalkan ambiguitas, prompt yang efektif harus...",
        en_text: "To minimize ambiguity, an effective prompt should be...",
        id_options: ["Sesingkat mungkin.", "Jelas, spesifik, dan membatasi (constrained).", "Berisi banyak pertanyaan.", "Ditulis dalam bahasa yang berbeda dari bahasa output."],
        en_options: ["As short as possible.", "Clear, specific, and constrained.", "Contain many questions.", "Written in a different language from the output language."],
        correct_answer: "B",
        id_explanation: "Prompt harus eksplisit. Kejelasan dan batasan (seperti format atau peran) mengurangi ruang interpretasi model.",
        en_explanation: "The prompt must be explicit. Clarity and constraints (like format or role) reduce the model's room for interpretation.",
    },
    // MODUL 3 & 4: Model Alibaba Cloud, RAG, dan Agents (Aplikasi Praktis)
    {
        id: 21,
        id_text: "Model Large Language Model (LLM) utama yang dikembangkan oleh Alibaba Cloud dan merupakan inti dari banyak solusi GenAI mereka adalah...",
        en_text: "The main Large Language Model (LLM) developed by Alibaba Cloud and central to many of their GenAI solutions is...",
        id_options: ["LLaMA", "DeepSeek", "Qwen", "GPT-4"],
        en_options: ["LLaMA", "DeepSeek", "Qwen", "GPT-4"],
        correct_answer: "C",
        id_explanation: "Qwen (Tongyi Qianwen) adalah keluarga model LLM fondasi Alibaba Cloud yang digunakan di seluruh ekosistem AI mereka.",
        en_explanation: "Qwen (Tongyi Qianwen) is Alibaba Cloud's family of foundation LLM models used across their AI ecosystem.",
    },
    {
        id: 22,
        id_text: "Platform komputasi AI serba guna Alibaba Cloud yang dirancang untuk mendukung pelatihan, fine-tuning, dan penyebaran model AI secara end-to-end adalah...",
        en_text: "The general-purpose AI computing platform from Alibaba Cloud designed to support end-to-end AI model training, fine-tuning, and deployment is...",
        id_options: ["ECS (Elastic Compute Service)", "RDS (Relational Database Service)", "PAI (Platform for AI)", "OSS (Object Storage Service)"],
        en_options: ["ECS (Elastic Compute Service)", "RDS (Relational Database Service)", "PAI (Platform for AI)", "OSS (Object Storage Service)"],
        correct_answer: "C",
        id_explanation: "PAI (Platform for AI) adalah pusat layanan AI Alibaba Cloud yang menyediakan alat dan infrastruktur untuk seluruh siklus hidup pengembangan model.",
        en_explanation: "PAI (Platform for AI) is the central AI service hub of Alibaba Cloud, providing tools and infrastructure for the entire model development lifecycle.",
    },
    {
        id: 23,
        id_text: "Untuk seorang Insinyur GenAI yang ingin melakukan fine-tuning Qwen dengan data bisnis spesifik tanpa banyak coding, platform Alibaba Cloud mana yang paling sesuai?",
        en_text: "For a GenAI Engineer who wants to fine-tune Qwen with specific business data without extensive coding, which Alibaba Cloud platform is most suitable?",
        id_options: ["MaxCompute", "Cloud Firewall", "Model Studio (di dalam PAI)", "ApsaraDB"],
        en_options: ["MaxCompute", "Cloud Firewall", "Model Studio (within PAI)", "ApsaraDB"],
        correct_answer: "C",
        id_explanation: "Model Studio dalam PAI adalah lingkungan low-code/no-code yang menyediakan interface visual untuk melatih dan menyetel model fondasi.",
        en_explanation: "Model Studio within PAI is a low-code/no-code environment that provides a visual interface for training and fine-tuning foundation models.",
    },
    {
        id: 24,
        id_text: "Apa tujuan utama dari teknik RAG (Retrieval Augmented Generation)?",
        en_text: "What is the main purpose of the RAG (Retrieval Augmented Generation) technique?",
        id_options: ["Mengganti model fondasi LLM.", "Menyediakan konteks faktual dan up-to-date dari data eksternal/internal kepada LLM sebelum menjawab.", "Membuat LLM menjadi model gambar.", "Hanya untuk pelatihan model."],
        en_options: ["To replace the foundation LLM.", "To provide factual and up-to-date context from external/internal data to the LLM before answering.", "To convert the LLM into an image model.", "Only for model training."],
        correct_answer: "B",
        id_explanation: "RAG mengambil (retrieve) informasi yang relevan dari knowledge base eksternal dan menambahkannya ke prompt, mengurangi halusinasi dan meningkatkan akurasi faktual.",
        en_explanation: "RAG retrieves relevant information from an external knowledge base and adds it to the prompt, reducing hallucination and improving factual accuracy.",
    },
    {
        id: 25,
        id_text: "Dalam arsitektur RAG, layanan apa yang paling tepat di Alibaba Cloud untuk menyimpan representasi numerik (embedding) dari dokumen Anda?",
        en_text: "In a RAG architecture, which Alibaba Cloud service is most appropriate for storing the numerical representations (embeddings) of your documents?",
        id_options: ["Object Storage Service (OSS)", "DashVector (Vector Database Service)", "Server Load Balancer (SLB)", "Virtual Private Cloud (VPC)"],
        en_options: ["Object Storage Service (OSS)", "DashVector (Vector Database Service)", "Server Load Balancer (SLB)", "Virtual Private Cloud (VPC)"],
        correct_answer: "B",
        id_explanation: "DashVector adalah layanan Vector Database Alibaba Cloud yang dioptimalkan untuk menyimpan dan mencari embedding vektor berdimensi tinggi dengan cepat, yang merupakan inti dari RAG.",
        en_explanation: "DashVector is Alibaba Cloud's Vector Database service optimized for fast storage and search of high-dimensional vector embeddings, which is the core of RAG.",
    },
    {
        id: 26,
        id_text: "Kapan fine-tuning lebih disukai daripada RAG?",
        en_text: "When is fine-tuning preferred over RAG?",
        id_options: ["Saat Anda perlu mengakses data real-time.", "Saat Anda perlu menyesuaikan nada bicara (tone) dan kemampuan model dalam mengikuti instruksi secara mendalam.", "Saat Anda hanya perlu menjawab pertanyaan berdasarkan dokumen.", "Tidak ada perbedaan."],
        en_options: ["When you need to access real-time data.", "When you need to adjust the model's tone/style and instruction-following capability in depth.", "When you only need to answer questions based on documents.", "There is no difference."],
        correct_answer: "B",
        id_explanation: "Fine-tuning mengubah bobot model, sehingga lebih efektif untuk mengajarkan gaya bicara, format, dan instruksi baru, dibandingkan RAG yang hanya menambahkan konteks.",
        en_explanation: "Fine-tuning modifies the model's weights, making it more effective for teaching new styles, formats, and instructions, compared to RAG which only adds context.",
    },
    {
        id: 27,
        id_text: "Apa yang membedakan Agen AI (AI Agent) dari chatbot biasa?",
        en_text: "What differentiates an AI Agent from a regular chatbot?",
        id_options: ["Agen AI dapat berbicara dalam banyak bahasa.", "Agen AI hanya menggunakan prompt pendek.", "Agen AI memiliki kemampuan untuk merencanakan dan mengambil tindakan terprogram (misalnya, memanggil API) untuk mencapai tujuan.", "Agen AI lebih murah."],
        en_options: ["AI Agents can speak multiple languages.", "AI Agents only use short prompts.", "AI Agents have the ability to plan and take programmed actions (e.g., call APIs) to achieve goals.", "AI Agents are cheaper."],
        correct_answer: "C",
        id_explanation: "Agen AI dirancang untuk otonomi. Mereka memiliki mekanisme perencanaan (Planning) dan penggunaan tools (Action/Function Calling) untuk berinteraksi dengan dunia luar.",
        en_explanation: "AI Agents are designed for autonomy. They have Planning and Tool-use (Action/Function Calling) mechanisms to interact with the external world.",
    },
    {
        id: 28,
        id_text: "Jika Anda menerapkan workflow Multi-Agent, itu berarti...",
        en_text: "If you implement a Multi-Agent workflow, it means...",
        id_options: ["Model Anda dilatih di banyak negara.", "Model Anda dapat mengobrol dengan banyak pengguna sekaligus.", "Tugas kompleks dipecah dan ditangani oleh beberapa Agen yang berkolaborasi (misalnya, Agen Perencana dan Agen Eksekutor).", "Anda menggunakan model dari berbagai vendor."],
        en_options: ["Your model is trained in many countries.", "Your model can chat with many users simultaneously.", "Complex tasks are broken down and handled by multiple collaborating Agents (e.g., Planner Agent and Executor Agent).", "You are using models from various vendors."],
        correct_answer: "C",
        id_explanation: "Workflow Multi-Agent menggunakan spesialisasi, di mana setiap agen (misalnya Agen Pengumpul Data, Agen Penganalisis) menangani sub-tugas tertentu.",
        en_explanation: "A Multi-Agent Workflow uses specialization, where each agent (e.g., Data Gathering Agent, Analysis Agent) handles a specific sub-task.",
    },
    {
        id: 29,
        id_text: "Setelah fine-tuning model Qwen selesai di PAI, langkah apa yang harus diambil untuk menjadikannya dapat digunakan oleh aplikasi pengguna?",
        en_text: "After fine-tuning the Qwen model is complete in PAI, what step must be taken to make it usable by user applications?",
        id_options: ["Menghapus data pelatihan.", "Menyimpannya di Local Drive.", "Menyebarkan model sebagai Layanan Inferensi (API).", "Mematikan akun cloud."],
        en_options: ["Deleting the training data.", "Storing it on a Local Drive.", "Deploying the model as an Inference Service (API).", "Shutting down the cloud account."],
        correct_answer: "C",
        id_explanation: "Deployment sebagai Layanan Inferensi (API Endpoint) memungkinkan aplikasi eksternal mengirim prompt dan menerima output dari model melalui jaringan.",
        en_explanation: "Deployment as an Inference Service (API Endpoint) allows external applications to send prompts and receive output from the model over the network.",
    },
    {
        id: 30,
        id_text: "Apa manfaat operasionalisasi model (LLMOps) di Alibaba Cloud?",
        en_text: "What is the benefit of model operationalization (LLMOps) on Alibaba Cloud?",
        id_options: ["Hanya untuk membeli produk Alibaba.", "Otomatisasi pemantauan kinerja, penskalaan, dan pembaruan model yang telah diterapkan.", "Mengurangi bandwidth internet.", "Membuat prompt baru secara otomatis."],
        en_options: ["Only for buying Alibaba products.", "Automation of performance monitoring, scaling, and updating deployed models.", "Reducing internet bandwidth.", "Automatically creating new prompts."],
        correct_answer: "B",
        id_explanation: "LLMOps adalah serangkaian praktik (mirip DevOps) untuk mengelola model LLM dalam lingkungan produksi, memastikan keandalan dan efisiensi.",
        en_explanation: "LLMOps is a set of practices (similar to DevOps) for managing LLM models in a production environment, ensuring reliability and efficiency.",
    },
    {
        id: 31,
        id_text: "Jika Anda ingin model GenAI Anda secara otomatis melakukan tugas seperti mencari data di luar lingkungan Alibaba Cloud, Anda harus memberikan Agen AI Anda...",
        en_text: "If you want your GenAI model to automatically perform tasks like searching for data outside the Alibaba Cloud environment, you must provide your AI Agent with...",
        id_options: ["Data pelatihan yang lebih banyak.", "Akses ke tools atau API eksternal.", "Prompt yang lebih pendek.", "Model yang lebih kecil."],
        en_options: ["More training data.", "Access to external tools or APIs.", "Shorter prompts.", "A smaller model."],
        correct_answer: "B",
        id_explanation: "Agen AI menggunakan tools atau function calling untuk memperluas kemampuannya melampaui data pelatihan internalnya, memungkinkan interaksi dengan sistem eksternal.",
        en_explanation: "AI Agents use tools or function calling to extend their capabilities beyond their internal training data, allowing interaction with external systems.",
    },
    {
        id: 32,
        id_text: "Untuk mengidentifikasi dan menggambarkan solusi GenAI yang tepat di Alibaba Cloud, seorang Insinyur GenAI harus memahami Core Capabilities dari...",
        en_text: "To identify and describe the correct GenAI solution on Alibaba Cloud, a GenAI Engineer must understand the Core Capabilities of...",
        id_options: ["RDS, OSS, dan ECS.", "Qwen, PAI, dan Model Studio.", "MaxCompute, DataWorks, dan QuickBI.", "SLB, CDN, dan VPC."],
        en_options: ["RDS, OSS, and ECS.", "Qwen, PAI, and Model Studio.", "MaxCompute, DataWorks, and QuickBI.", "SLB, CDN, and VPC."],
        correct_answer: "B",
        id_explanation: "Qwen (model), PAI (platform), dan Model Studio (alat low-code) adalah pilar utama untuk pengembangan dan penerapan GenAI di Alibaba Cloud.",
        en_explanation: "Qwen (model), PAI (platform), and Model Studio (low-code tool) are the main pillars for GenAI development and deployment on Alibaba Cloud.",
    },
    {
        id: 33,
        id_text: "Apa risiko utama jika Anda deployment model GenAI tanpa sistem RAG untuk tugas yang memerlukan informasi perusahaan yang spesifik dan real-time?",
        en_text: "What is the main risk if you deploy a GenAI model without a RAG system for tasks requiring specific and real-time company information?",
        id_options: ["Model akan lebih mahal.", "Peningkatan risiko 'Halusinasi' dengan memberikan jawaban yang salah.", "Waktu deployment yang lebih lama.", "Prompt harus lebih panjang."],
        en_options: ["The model will be more expensive.", "Increased risk of 'Hallucination' by providing incorrect answers.", "Longer deployment time.", "The prompt must be longer."],
        correct_answer: "B",
        id_explanation: "Tanpa RAG, model hanya mengandalkan data pelatihan lamanya dan tidak dapat mengakses fakta bisnis terbaru, yang pasti menyebabkan halusinasi faktual.",
        en_explanation: "Without RAG, the model relies only on its old training data and cannot access the latest business facts, which inevitably leads to factual hallucination.",
    },
    {
        id: 34,
        id_text: "Teknik Prompting tingkat lanjut mana yang meminta model memecah masalah kompleks menjadi langkah-langkah, seperti yang dilakukan oleh Agen AI dalam proses perencanaan?",
        en_text: "Which advanced Prompting technique asks the model to break down a complex problem into steps, similar to how an AI Agent performs planning?",
        id_options: ["Zero-Shot", "Few-Shot", "Chain-of-Thought (CoT)", "Format Constraint"],
        en_options: ["Zero-Shot", "Few-Shot", "Chain-of-Thought (CoT)", "Format Constraint"],
        correct_answer: "C",
        id_explanation: "CoT (Chain-of-Thought) mendorong penalaran bertahap, menjadikannya kunci dalam desain Agen AI yang perlu membuat rencana eksekusi yang logis.",
        en_explanation: "CoT (Chain-of-Thought) encourages stepwise reasoning, making it key in the design of AI Agents that need to create logical execution plans.",
    },
    {
        id: 35,
        id_text: "Dalam Augmentasi Model, apa yang dimaksud dengan tool-use atau pemanggilan fungsi (function calling)?",
        en_text: "In Model Augmentation, what is meant by tool-use or function calling?",
        id_options: ["Mengubah model menjadi lebih besar.", "Kemampuan model (Agen) untuk memanggil kode atau API untuk melakukan tindakan di dunia nyata.", "Memberi model data baru.", "Mengatur biaya model."],
        en_options: ["Making the model larger.", "The model's (Agent's) ability to call code or APIs to perform actions in the real world.", "Giving the model new data.", "Regulating model costs."],
        correct_answer: "B",
        id_explanation: "Tool-use memungkinkan model menjalankan kode atau berinteraksi dengan layanan eksternal (misalnya, mencari web, mengirim email) untuk menyelesaikan tugas.",
        en_explanation: "Tool-use allows the model to execute code or interact with external services (e.g., search the web, send an email) to complete a task.",
    },
    {
        id: 36,
        id_text: "Model Studio di PAI memfasilitasi low-code/no-code untuk GenAI. Manakah manfaat utama dari pendekatan ini bagi Insinyur GenAI?",
        en_text: "Model Studio in PAI facilitates low-code/no-code for GenAI. What is the main benefit of this approach for the GenAI Engineer?",
        id_options: ["Mempercepat waktu ke pasar (time-to-market) untuk aplikasi GenAI.", "Mengurangi ketergantungan pada fine-tuning.", "Menghilangkan kebutuhan akan prompt engineering.", "Hanya dapat digunakan untuk model teks."],
        en_options: ["To accelerate time-to-market for GenAI applications.", "To reduce reliance on fine-tuning.", "To eliminate the need for prompt engineering.", "It can only be used for text models."],
        correct_answer: "A",
        id_explanation: "Pendekatan low-code secara dramatis mengurangi waktu yang dibutuhkan untuk mengembangkan dan menyebarkan solusi AI ke pengguna akhir.",
        en_explanation: "The low-code approach dramatically reduces the time required to develop and deploy AI solutions to end-users.",
    },
    {
        id: 37,
        id_text: "Proses pelatihan model generatif (LLM) pada data besar secara umum disebut...",
        en_text: "The process of training a generative model (LLM) on vast amounts of data is generally called...",
        id_options: ["Inferensi.", "Deployment.", "Pre-training.", "Retrieval."],
        en_options: ["Inference.", "Deployment.", "Pre-training.", "Retrieval."],
        correct_answer: "C",
        id_explanation: "Pre-training adalah tahap awal yang padat komputasi di mana model belajar dari data umum skala besar.",
        en_explanation: "Pre-training is the initial, computationally intensive stage where the model learns from vast, general-purpose data.",
    },
    {
        id: 38,
        id_text: "Anda perlu menghasilkan ringkasan yang objektif dari dokumen tanpa memasukkan pendapat pribadi. Komponen prompt yang paling penting adalah...",
        en_text: "You need to generate an objective summary of a document without including personal opinions. Which prompt component is most important?",
        id_options: ["Format (misalnya: Tabel)", "Task (misalnya: Rangkum)", "Constraint/Role (misalnya: 'Bertindak sebagai editor yang objektif')", "Context (misalnya: Dokumen)"],
        en_options: ["Format (e.g.: Table)", "Task (e.g.: Summarize)", "Constraint/Role (e.g.: 'Act as an objective editor')", "Context (e.g.: Document)"],
        correct_answer: "C",
        id_explanation: "Role ('editor yang objektif') adalah cara terkuat untuk memaksakan batasan pada nada (tone) dan gaya keluaran model.",
        en_explanation: "The Role ('objective editor') is the strongest way to impose constraints on the tone and style of the model's output.",
    },
    {
        id: 39,
        id_text: "Mengapa Insinyur GenAI perlu mempertimbangkan security and compliance (keamanan dan kepatuhan) dalam workflow RAG?",
        en_text: "Why does a GenAI Engineer need to consider security and compliance in a RAG workflow?",
        id_options: ["Vektor database membutuhkan firewall khusus.", "Untuk memastikan data sensitif yang diambil (retrieved) aman dan hanya dapat diakses oleh pengguna yang berwenang.", "Untuk mempercepat proses retrieval.", "Untuk mengurangi ukuran model Qwen."],
        en_options: ["Vector databases require a special firewall.", "To ensure retrieved sensitive data is secure and accessible only by authorized users.", "To speed up the retrieval process.", "To reduce the size of the Qwen model."],
        correct_answer: "B",
        id_explanation: "Data yang digunakan dalam RAG (misalnya, dokumen internal perusahaan) seringkali sensitif. Keamanan diperlukan untuk mencegah akses atau kebocoran yang tidak sah.",
        en_explanation: "Data used in RAG (e.g., internal company documents) is often sensitive. Security is needed to prevent unauthorized access or leakage.",
    },
    {
        id: 40,
        id_text: "Alibaba Cloud menyediakan berbagai layanan AI. Jika Anda merekomendasikan Qwen, fokus utama layanan tersebut adalah...",
        en_text: "Alibaba Cloud provides various AI services. If you recommend Qwen, the main focus of that service is...",
        id_options: ["Database.", "Jaringan.", "Pemrosesan dan Generasi Bahasa Alami (LLM).", "Penyimpanan objek."],
        en_options: ["Database.", "Networking.", "Natural Language Processing and Generation (LLM).", "Object storage."],
        correct_answer: "C",
        id_explanation: "Qwen adalah model fondasi Alibaba, yang secara inheren berfokus pada kemampuan Pemahaman dan Generasi Bahasa.",
        en_explanation: "Qwen is Alibaba's foundation model, inherently focused on Language Understanding and Generation capabilities.",
    },
    {
        id: 41,
        id_text: "Apa perbedaan kunci antara Fine-tuning dan Prompt Engineering?",
        en_text: "What is the key difference between Fine-tuning and Prompt Engineering?",
        id_options: ["Fine-tuning mengubah bobot model, sedangkan Prompt Engineering hanya mengubah input instruksi.", "Fine-tuning lebih cepat.", "Prompt Engineering lebih mahal.", "Keduanya sama."],
        en_options: ["Fine-tuning changes model weights, while Prompt Engineering only changes instruction input.", "Fine-tuning is faster.", "Prompt Engineering is more expensive.", "They are both the same."],
        correct_answer: "A",
        id_explanation: "Fine-tuning memerlukan komputasi GPU untuk memodifikasi parameter model. Prompt Engineering hanyalah manipulasi teks input/output.",
        en_explanation: "Fine-tuning requires GPU computation to modify model parameters. Prompt Engineering is simply input/output text manipulation.",
    },
    {
        id: 42,
        id_text: "Jika prompt Anda meminta Qwen untuk merespons dalam format JSON untuk integrasi API, komponen prompt mana yang Anda tentukan?",
        en_text: "If your prompt asks Qwen to respond in JSON format for API integration, which prompt component are you specifying?",
        id_options: ["Role", "Task", "Format", "Context"],
        en_options: ["Role", "Task", "Format", "Context"],
        correct_answer: "C",
        id_explanation: "JSON adalah Format Keluaran (Output Format) yang terstruktur, ini adalah batasan yang jelas pada bentuk respons model.",
        en_explanation: "JSON is a structured Output Format, which is a clear constraint on the form of the model's response.",
    },
    {
        id: 43,
        id_text: "Workflow Multi-Agent adalah solusi ideal untuk tugas-tugas yang membutuhkan...",
        en_text: "A Multi-Agent Workflow is the ideal solution for tasks requiring...",
        id_options: ["Satu langkah eksekusi sederhana.", "Otomasi ujung ke ujung yang kompleks dengan banyak interaksi dan pengambilan keputusan.", "Hanya pembuatan gambar.", "Pengurangan biaya komputasi."],
        en_options: ["A single, simple execution step.", "Complex end-to-end automation with multiple interactions and decision-making.", "Only image generation.", "Reduction of computing costs."],
        correct_answer: "B",
        id_explanation: "Multi-Agent meniru tim spesialis manusia, paling baik untuk proses bisnis yang kompleks dan panjang yang memerlukan banyak langkah terpisah.",
        en_explanation: "Multi-Agent mimics a human specialist team, best suited for complex, lengthy business processes requiring many separate steps.",
    },
    {
        id: 44,
        id_text: "Dalam konteks Deployment GenAI, apa yang dimaksud dengan Inferensi (Inference)?",
        en_text: "In the context of GenAI Deployment, what is meant by Inference?",
        id_options: ["Proses pelatihan model.", "Proses model menghasilkan output berdasarkan input (prompt) yang diberikan.", "Proses fine-tuning.", "Proses penyimpanan data."],
        en_options: ["The model training process.", "The process where the model generates output based on the input (prompt).", "The fine-tuning process.", "The data storage process."],
        correct_answer: "B",
        id_explanation: "Inferensi adalah penggunaan model yang telah dilatih (yaitu, memintanya untuk membuat prediksi atau menghasilkan teks/gambar).",
        en_explanation: "Inference is the use of a trained model (i.e., asking it to make a prediction or generate text/images).",
    },
    {
        id: 45,
        id_text: "Model Studio di PAI dapat membantu Insinyur GenAI dalam hal Experiment Tracking (Pelacakan Eksperimen), yang berarti...",
        en_text: "Model Studio in PAI can assist the GenAI Engineer with Experiment Tracking, which means...",
        id_options: ["Melacak pengguna yang menggunakan model.", "Mencatat dan membandingkan berbagai percobaan fine-tuning model dan metrik kinerjanya.", "Memblokir akses eksternal.", "Mengatur alokasi CPU."],
        en_options: ["Tracking users who use the model.", "Logging and comparing various model fine-tuning experiments and their performance metrics.", "Blocking external access.", "Managing CPU allocation."],
        correct_answer: "B",
        id_explanation: "Experiment Tracking adalah fitur kunci LLMOps yang membantu tim melacak versi model, set data, dan hyperparameter untuk reproduksibilitas.",
        en_explanation: "Experiment Tracking is a key LLMOps feature that helps teams track model versions, datasets, and hyperparameters for reproducibility.",
    },
    {
        id: 46,
        id_text: "Apa yang menjadi batasan utama dari Zero-Shot Prompting?",
        en_text: "What is the main limitation of Zero-Shot Prompting?",
        id_options: ["Model terlalu spesifik.", "Model mungkin gagal menghasilkan output yang sangat spesifik atau mengikuti format baru.", "Model memerlukan biaya yang tinggi.", "Model hanya merespons dalam bahasa Inggris."],
        en_options: ["The model is too specific.", "The model may fail to produce very specific output or follow a new format.", "The model requires high costs.", "The model only responds in English."],
        correct_answer: "B",
        id_explanation: "Tanpa contoh (shots) atau panduan, Zero-Shot sering kali kurang akurat pada tugas yang spesifik atau memerlukan format keluaran yang unik.",
        en_explanation: "Without examples (shots) or guidance, Zero-Shot is often less accurate on specific tasks or those requiring unique output formats.",
    },
    {
        id: 47,
        id_text: "PAI-Lingjun (layanan komputasi berkinerja tinggi di PAI) sering digunakan untuk...",
        en_text: "PAI-Lingjun (high-performance computing service within PAI) is often used for...",
        id_options: ["Menyimpan file kecil.", "Mengelola database SQL.", "Pelatihan dan fine-tuning model fondasi yang intensif komputasi (GPU).", "Penyeimbangan beban jaringan."],
        en_options: ["Storing small files.", "Managing SQL databases.", "Training and fine-tuning computationally intensive foundation models (GPU).", "Network load balancing."],
        correct_answer: "C",
        id_explanation: "Pelatihan model fondasi membutuhkan akselerator seperti GPU atau NPU, dan PAI-Lingjun menyediakan sumber daya komputasi tersebut.",
        en_explanation: "Foundation model training requires accelerators like GPUs or NPUs, and PAI-Lingjun provides these computing resources.",
    },
    {
        id: 48,
        id_text: "Dalam konteks LLMOps, mengapa penskalaan otomatis (autoscaling) model GenAI yang di-deploy menjadi penting?",
        en_text: "In the context of LLMOps, why is autoscaling of deployed GenAI models important?",
        id_options: ["Untuk mengurangi biaya penyimpanan.", "Untuk mengelola lonjakan beban kerja pengguna tanpa gangguan layanan (menjaga latensi rendah).", "Untuk meningkatkan akurasi fine-tuning.", "Untuk memblokir akses ke API."],
        en_options: ["To reduce storage costs.", "To manage user workload spikes without service interruption (maintaining low latency).", "To increase fine-tuning accuracy.", "To block access to the API."],
        correct_answer: "B",
        id_explanation: "Autoscaling memastikan bahwa saat permintaan (load) inferensi meningkat, sumber daya komputasi menyesuaikan diri secara otomatis untuk mempertahankan kinerja.",
        en_explanation: "Autoscaling ensures that when inference demand (load) increases, computing resources adjust automatically to maintain performance.",
    },
    {
        id: 49,
        id_text: "Jika Anda menggunakan prompt yang secara eksplisit meminta model untuk menghasilkan teks 'gaya Shakespeare,' ini adalah contoh dari upaya untuk mengontrol...",
        en_text: "If you use a prompt that explicitly asks the model to generate text in the 'Shakespearean style,' this is an example of an attempt to control the...",
        id_options: ["Tone/Style", "Context", "Tool-Use", "Retrieval"],
        en_options: ["Tone/Style", "Context", "Tool-Use", "Retrieval"],
        correct_answer: "A",
        id_explanation: "Gaya atau Nada (Tone/Style) merujuk pada karakteristik linguistik dan artistik dari keluaran yang diminta.",
        en_explanation: "Tone/Style refers to the linguistic and artistic characteristics of the requested output.",
    },
    {
        id: 50,
        id_text: "Jika Insinyur GenAI merekomendasikan Qwen untuk tugas ringkasan dokumen, ini didasarkan pada pengetahuan bahwa Qwen adalah model yang kuat dalam hal...",
        en_text: "If the GenAI Engineer recommends Qwen for document summarization tasks, this is based on the knowledge that Qwen is a powerful model in terms of...",
        id_options: ["Pengenalan Wajah.", "Pemahaman dan Generasi Bahasa Alami (NLP/NLG).", "Pengelolaan basis data.", "Keamanan siber."],
        en_options: ["Face Recognition.", "Natural Language Understanding and Generation (NLP/NLG).", "Database management.", "Cybersecurity."],
        correct_answer: "B",
        id_explanation: "Ringkasan adalah tugas inti dari NLP (Natural Language Processing) dan NLG (Natural Language Generation), di mana LLM seperti Qwen unggul.",
        en_explanation: "Summarization is a core task of NLP (Natural Language Processing) and NLG (Natural Language Generation), where LLMs like Qwen excel.",
    }
];

// --- VARIABEL KUIS ---
const TIME_LIMIT_MINUTES = 45; // Batas Waktu Ujian (45 menit)
const PASSING_THRESHOLD = 0.70; // 70% untuk lulus

let currentQuestionIndex = 0;
// userAnswers menyimpan status setiap soal, termasuk jawaban yang dipilih dan status dijawab.
let userAnswers = new Array(quizData.length).fill(null); 
let currentLanguage = 'id';
let timerInterval;
let timeLeftSeconds = TIME_LIMIT_MINUTES * 60;

// --- DOM ELEMENTS ---
const elements = {
    // Navigasi & Tampilan
    mainContent: document.getElementById('main-content'),
    infoPanel: document.getElementById('info-panel'),
    quizArea: document.getElementById('quiz-area'),
    resultsArea: document.getElementById('results-area'),
    detailArea: document.getElementById('detail-area'),
    historyPanel: document.getElementById('history-panel'),
    
    // Tombol Utama
    startBtn: document.getElementById('start-quiz-btn'),
    languageToggle: document.getElementById('language-toggle'),
    
    // Kuis
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    progressBar: document.getElementById('progress-bar'),
    timerDisplay: document.getElementById('timer-display'),
    qNavGrid: document.getElementById('question-navigation'),
    prevBtn: document.getElementById('prev-question-btn'),
    nextBtn: document.getElementById('next-question-btn'),
    finishBtn: document.getElementById('finish-quiz-btn'),

    // Hasil
    scoreSummary: document.getElementById('score-summary'),
    passMessage: document.getElementById('pass-message'),
    viewDetailsBtn: document.getElementById('view-details-btn'),
    restartBtn: document.getElementById('restart-quiz-btn'),
    detailList: document.getElementById('detail-list'),
    backToResultsBtn: document.getElementById('back-to-results-btn'),

    // Menu
    btnHome: document.getElementById('btn-home'),
    btnHistory: document.getElementById('btn-history'),
    historyList: document.getElementById('history-list'),
    noHistoryMsg: document.getElementById('no-history-msg')
};

// --- FUNGSI UTAMA ---

/** Mengatur panel mana yang aktif (ditampilkan) */
function setPanel(panelId) {
    const panels = [elements.infoPanel, elements.quizArea, elements.resultsArea, elements.detailArea, elements.historyPanel];
    const navBtns = [elements.btnHome, elements.btnHistory];

    panels.forEach(panel => {
        panel.style.display = 'none';
        panel.classList.remove('active-panel');
    });

    navBtns.forEach(btn => btn.classList.remove('active'));

    const activePanel = document.getElementById(panelId);
    if (activePanel) {
        activePanel.style.display = 'block';
        activePanel.classList.add('active-panel');

        if (panelId === 'info-panel' || panelId === 'quiz-area' || panelId === 'results-area' || panelId === 'detail-area') {
            elements.btnHome.classList.add('active');
        } else if (panelId === 'history-panel') {
            elements.btnHistory.classList.add('active');
            loadHistory();
        }
    }
}

/** Menerjemahkan teks UI saat tombol ganti bahasa diklik */
function translateText() {
    const isEn = currentLanguage === 'en';
    
    // Header & Toggle
    document.getElementById('main-title').textContent = "ACA-GenAI: Full Featured Exam Simulator";
    elements.languageToggle.textContent = isEn ? '🇮🇩 ID / 🇺🇸 EN' : '🇺🇸 EN / 🇮🇩 ID';

    // Info Panel
    elements.infoPanel.querySelector('h2').textContent = isEn ? '✨ Welcome, GenAI Engineer!' : '✨ Selamat Datang, Insinyur GenAI!';
    elements.infoPanel.querySelector('p').textContent = isEn ? `This simulation has 50 questions with a time limit of 45 minutes. The design ensures a comfortable and professional learning experience.` : `Simulasi ini memiliki 50 soal dengan batas waktu 45 menit. Desain ini memastikan pengalaman belajar yang nyaman dan profesional.`;
    elements.infoPanel.querySelector('.motivation').textContent = isEn ? 'This modern, responsive, and full-featured display will support your preparation.' : 'Tampilan modern, responsif, dan kaya fitur ini akan mendukung persiapan Anda.';
    elements.startBtn.textContent = isEn ? 'Start Exam 🚀' : 'Mulai Ujian 🚀';
    document.getElementById('time-limit-display').textContent = isEn ? `${TIME_LIMIT_MINUTES} Minutes` : `${TIME_LIMIT_MINUTES} Menit`;

    // Menu
    document.getElementById('menu-title').textContent = isEn ? 'Main Menu' : 'Menu Utama';
    elements.btnHome.innerHTML = isEn ? '🏠 Home' : '🏠 Beranda';
    elements.btnHistory.innerHTML = isEn ? '⏳ Test History' : '⏳ Riwayat Tes';

    // Kuis
    elements.prevBtn.textContent = isEn ? '← Previous' : '← Sebelumnya';
    elements.nextBtn.textContent = isEn ? 'Next →' : 'Selanjutnya →';
    elements.finishBtn.textContent = isEn ? 'Finish Exam' : 'Selesai Ujian';

    // Tampilkan ulang soal atau hasil saat ini untuk memperbarui teks
    if (elements.quizArea.style.display !== 'none') {
        displayQuestion();
    } else if (elements.resultsArea.style.display !== 'none') {
        showResults(false); // Terjemahkan hasil tanpa menghitung ulang
    } else if (elements.detailArea.style.display !== 'none') {
        viewDetails(false); // Terjemahkan detail
    } else if (elements.historyPanel.style.display !== 'none') {
        loadHistory(); // Muat ulang riwayat untuk terjemahan
    }
}

/** Mengatur dan memulai waktu ujian */
function startTimer() {
    clearInterval(timerInterval);
    // Jika timer direset, atur kembali ke batas waktu penuh
    if (userAnswers.every(a => a === null)) {
         timeLeftSeconds = TIME_LIMIT_MINUTES * 60;
    }
   
    timerInterval = setInterval(() => {
        timeLeftSeconds--;

        const minutes = Math.floor(timeLeftSeconds / 60);
        const seconds = timeLeftSeconds % 60;
        
        elements.timerDisplay.textContent = `⏰ ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        // Perubahan warna timer saat 1 menit terakhir
        if (timeLeftSeconds <= 60 && timeLeftSeconds > 0) {
            elements.timerDisplay.style.color = 'var(--incorrect-color)'; 
        } else if (timeLeftSeconds <= 0) {
            clearInterval(timerInterval);
            elements.timerDisplay.textContent = currentLanguage === 'id' ? 'WAKTU HABIS!' : 'TIME\'S UP!';
            finishQuiz();
        } else {
            elements.timerDisplay.style.color = 'var(--correct-color)';
        }
    }, 1000);
}

// --- LOGIKA KUIS & NAVIGASI ---

/** Menampilkan soal saat ini ke DOM */
function displayQuestion() {
    // Memastikan indeks tetap dalam batas
    if (currentQuestionIndex < 0) currentQuestionIndex = 0;
    if (currentQuestionIndex >= quizData.length) currentQuestionIndex = quizData.length - 1;

    const currentQuestion = quizData[currentQuestionIndex];
    const userAnswer = userAnswers[currentQuestionIndex];
    
    // Update Teks Soal (Teks bersih, tanpa markdown)
    const qNumber = currentQuestionIndex + 1;
    const qText = currentLanguage === 'id' ? currentQuestion.id_text : currentQuestion.en_text;
    elements.questionText.textContent = `${qNumber}/${quizData.length}. ${qText}`;
    
    // Update Opsi Jawaban (Teks bersih, tanpa markdown)
    const options = currentLanguage === 'id' ? currentQuestion.id_options : currentQuestion.en_options;
    elements.optionsContainer.innerHTML = '';
    
    options.forEach((optionText, index) => {
        const optionElement = document.createElement('div');
        const label = String.fromCharCode(65 + index); // A, B, C, D
        optionElement.className = 'option';
        
        // Memastikan label opsi (A, B, C, D) dicetak tebal dengan tag <strong> untuk tampilan profesional
        optionElement.innerHTML = `<strong>${label}.</strong> ${optionText}`;
        optionElement.dataset.label = label;
        
        // Tandai Jawaban yang Sudah Dipilih
        if (userAnswer && userAnswer.selectedAnswer === label) {
            optionElement.classList.add('selected');
        }

        // Tambahkan Event Listener 
        optionElement.addEventListener('click', () => selectAnswer(optionElement));

        elements.optionsContainer.appendChild(optionElement);
    });

    // Update Progress Bar
    const answeredCount = userAnswers.filter(a => a && a.isAnswered).length;
    const progressPercentage = (answeredCount / quizData.length) * 100;
    elements.progressBar.style.width = `${progressPercentage}%`;

    // Update Navigasi
    updateQuestionNavigation();
    updateNavigationButtons();
}

/** Menyimpan jawaban yang dipilih pengguna */
function selectAnswer(selectedElement) {
    const qIndex = currentQuestionIndex;
    const qData = quizData[qIndex];
    const selectedLabel = selectedElement.dataset.label;

    // Hapus kelas 'selected' dari semua opsi di soal ini
    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
    
    // Tambahkan kelas 'selected' pada opsi yang diklik
    selectedElement.classList.add('selected');

    // Simpan Jawaban ke userAnswers
    const isCorrect = selectedLabel === qData.correct_answer;

    userAnswers[qIndex] = {
        qId: qData.id,
        selectedAnswer: selectedLabel,
        isCorrect: isCorrect,
        isAnswered: true
    };
    
    // Update tampilan progress
    updateQuestionNavigation();
}

/** Mengatur status tombol Sebelumnya/Selanjutnya */
function updateNavigationButtons() {
    elements.prevBtn.disabled = currentQuestionIndex === 0;
    elements.nextBtn.disabled = currentQuestionIndex === quizData.length - 1;
}

/** Membuat dan memperbarui grid navigasi nomor soal */
function updateQuestionNavigation() {
    elements.qNavGrid.innerHTML = '';
    quizData.forEach((q, index) => {
        const btn = document.createElement('button');
        btn.className = 'q-nav-btn';
        btn.textContent = index + 1;
        
        // Pindah ke soal saat tombol diklik
        btn.onclick = () => { 
            currentQuestionIndex = index; 
            displayQuestion(); 
        };

        // Tambahkan kelas CSS untuk penandaan status
        if (index === currentQuestionIndex) {
            btn.classList.add('current');
        }
        if (userAnswers[index] && userAnswers[index].isAnswered) {
            btn.classList.add('answered');
        }
        elements.qNavGrid.appendChild(btn);
    });
}

/** Logika saat ujian selesai (waktu habis atau tombol Selesai diklik) */
function finishQuiz() {
    clearInterval(timerInterval);
    showResults(true);
    setPanel('results-area');
}

// --- LOGIKA HASIL & RIWAYAT ---

/** Menghitung total skor benar */
function calculateScore() {
    // Filter jawaban yang ada dan benar
    return userAnswers.filter(a => a && a.isCorrect).length;
}

/** Menampilkan ringkasan hasil ujian */
function showResults(shouldSaveHistory) {
    const totalCorrect = calculateScore();
    const totalQuestions = quizData.length;
    const passingScore = Math.ceil(totalQuestions * PASSING_THRESHOLD);
    const percentage = (totalCorrect / totalQuestions) * 100;
    const isPassed = totalCorrect >= passingScore;
    const timeTaken = (TIME_LIMIT_MINUTES * 60) - timeLeftSeconds;

    let summaryText, titleText, messageText;

    if (currentLanguage === 'id') {
        titleText = '🏆 Hasil Ujian Anda';
        summaryText = `Anda menjawab ${totalCorrect} dari ${totalQuestions} soal dengan benar (${percentage.toFixed(0)}%).`;
        if (isPassed) {
            messageText = `LULUS! 🎉 Selamat, Anda mencapai skor minimum ${passingScore} (70%). Anda siap untuk ujian ACA!`;
            elements.passMessage.style.color = 'var(--correct-color)';
        } else {
            messageText = `GAGAL. 😥 Anda memerlukan ${passingScore} jawaban benar untuk lulus. Terus Semangat Belajar!`;
            elements.passMessage.style.color = 'var(--incorrect-color)';
        }
    } else {
        titleText = '🏆 Your Exam Results';
        summaryText = `You answered ${totalCorrect} out of ${totalQuestions} questions correctly (${percentage.toFixed(0)}%).`;
        if (isPassed) {
            messageText = `PASS! 🎉 Congratulations, you achieved the minimum score of ${passingScore} (70%). You are ready for the ACA exam!`;
            elements.passMessage.style.color = 'var(--correct-color)';
        } else {
            messageText = `FAIL. 😥 You needed ${passingScore} correct answers to pass. Keep up the great work!`;
            elements.passMessage.style.color = 'var(--incorrect-color)';
        }
    }

    elements.resultsArea.querySelector('h2').textContent = titleText;
    elements.scoreSummary.textContent = summaryText + (currentLanguage === 'id' ? ' Waktu yang digunakan: ' : ' Time taken: ') + formatTime(timeTaken);
    elements.passMessage.textContent = messageText;
    elements.viewDetailsBtn.textContent = currentLanguage === 'id' ? 'Lihat Detail Jawaban' : 'View Answer Details';
    elements.restartBtn.textContent = currentLanguage === 'id' ? 'Kembali ke Beranda' : 'Back to Home';
    
    if (shouldSaveHistory) {
        saveHistory({
            score: totalCorrect,
            total: totalQuestions,
            isPassed: isPassed,
            timeTaken: timeTaken,
            date: new Date().toLocaleString()
        });
    }
}

/** Menampilkan detail jawaban benar/salah dan penjelasannya */
function viewDetails() {
    setPanel('detail-area');
    elements.detailList.innerHTML = '';
    elements.detailArea.querySelector('h2').textContent = currentLanguage === 'id' ? '📋 Detail Jawaban' : '📋 Answer Details';
    elements.backToResultsBtn.textContent = currentLanguage === 'id' ? '← Kembali ke Ringkasan' : '← Back to Summary';

    quizData.forEach((q, index) => {
        const answer = userAnswers[index];
        const isCorrect = answer ? answer.isCorrect : false;
        
        const item = document.createElement('div');
        item.className = `detail-item ${isCorrect ? 'correct' : 'incorrect'}`;
        
        const qText = currentLanguage === 'id' ? q.id_text : q.en_text;
        const explanation = currentLanguage === 'id' ? q.id_explanation : q.en_explanation;
        const options = currentLanguage === 'id' ? q.id_options : q.en_options;
        const correctLabel = q.correct_answer;
        const userLabel = answer ? answer.selectedAnswer : (currentLanguage === 'id' ? 'Tidak Dijawab' : 'Not Answered');

        // Mengambil teks opsi dari array options menggunakan index label (A=0, B=1, dst.)
        const getOptionText = (label) => {
            const index = label.charCodeAt(0) - 65;
            return options[index] || (currentLanguage === 'id' ? 'Tidak Ditemukan' : 'Not Found');
        };

        const correctText = getOptionText(correctLabel);
        const userText = (userLabel !== 'Tidak Dijawab' && userLabel !== 'Not Answered') ? getOptionText(userLabel) : userLabel;

        // Struktur tampilan detail dengan penjelasan singkat
        item.innerHTML = `
            <p><strong>Soal ${index + 1}:</strong> ${qText}</p>
            <p><strong>Jawaban Anda:</strong> ${userLabel}. ${userText}</p>
            <p><strong>Jawaban Benar:</strong> ${correctLabel}. ${correctText}</p>
            <div class="explanation">
                <strong>${currentLanguage === 'id' ? 'Penjelasan Singkat:' : 'Brief Explanation:'}</strong> ${explanation}
            </div>
        `;
        elements.detailList.appendChild(item);
    });
}

/** Mengambil riwayat tes dari Local Storage */
function getHistory() {
    try {
        const history = localStorage.getItem('acaGenaiHistory');
        return history ? JSON.parse(history) : [];
    } catch (e) {
        console.error("Error loading history:", e);
        return [];
    }
}

/** Menyimpan riwayat tes ke Local Storage */
function saveHistory(result) {
    const history = getHistory();
    history.unshift(result); // Tambahkan ke awal (paling baru di atas)
    // Simpan max 10 riwayat
    localStorage.setItem('acaGenaiHistory', JSON.stringify(history.slice(0, 10))); 
}

/** Menampilkan daftar riwayat tes */
function loadHistory() {
    const history = getHistory();
    elements.historyList.innerHTML = '';

    if (history.length === 0) {
        elements.historyList.innerHTML = `<p id="no-history-msg">${currentLanguage === 'id' ? 'Belum ada riwayat tes tersimpan.' : 'No test history saved.'}</p>`;
        return;
    }

    history.forEach((h, index) => {
        const item = document.createElement('div');
        const passStatus = h.isPassed 
            ? (currentLanguage === 'id' ? 'LULUS' : 'PASS') 
            : (currentLanguage === 'id' ? 'GAGAL' : 'FAIL');
        
        item.className = `history-item ${h.isPassed ? 'pass' : 'fail'}`;
        
        // Tampilkan hari, tanggal, waktu, dan jam secara real-time (saat tes selesai)
        const dateText = currentLanguage === 'id' ? 'Tanggal:' : 'Date:';
        const timeTakenText = currentLanguage === 'id' ? 'Waktu Ujian:' : 'Exam Time:';
        const testNum = history.length - index;

        item.innerHTML = `
            <div>
                <strong>Tes #${testNum}</strong>
                <p>${dateText} ${h.date}</p>
                <p>${timeTakenText} ${formatTime(h.timeTaken)}</p>
            </div>
            <div style="text-align: right;">
                <strong style="font-size: 1.4em;">${h.score}/${h.total}</strong>
                <p style="color: ${h.isPassed ? 'var(--correct-color)' : 'var(--incorrect-color)'}; font-weight: 700;">${passStatus}</p>
            </div>
        `;
        elements.historyList.appendChild(item);
    });
}

/** Fungsi utilitas untuk memformat total detik menjadi MM:SS */
function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// --- INISIALISASI & EVENT LISTENERS ---

function initializeQuiz() {
    setPanel('info-panel');
    userAnswers = new Array(quizData.length).fill(null);
    currentQuestionIndex = 0;
    timeLeftSeconds = TIME_LIMIT_MINUTES * 60;
    elements.timerDisplay.textContent = `⏰ ${String(TIME_LIMIT_MINUTES).padStart(2, '0')}:00`;

    // Event Listeners Utama
    elements.startBtn.onclick = () => {
        setPanel('quiz-area');
        startTimer();
        displayQuestion();
    };

    elements.languageToggle.onclick = () => {
        currentLanguage = currentLanguage === 'id' ? 'en' : 'id';
        translateText();
    };

    elements.finishBtn.onclick = () => {
        // Konfirmasi sebelum menyelesaikan ujian
        const confirmationMessage = currentLanguage === 'id' 
            ? 'Anda yakin ingin menyelesaikan ujian? Anda tidak dapat kembali.' 
            : 'Are you sure you want to finish the exam? You cannot go back.';
        if (confirm(confirmationMessage)) {
            finishQuiz();
        }
    };
    
    // Navigasi Hasil
    elements.restartBtn.onclick = () => initializeQuiz();
    elements.viewDetailsBtn.onclick = viewDetails;
    elements.backToResultsBtn.onclick = () => setPanel('results-area');

    // Navigasi Soal (Tombol Next/Prev)
    elements.nextBtn.onclick = () => { currentQuestionIndex++; displayQuestion(); };
    elements.prevBtn.onclick = () => { currentQuestionIndex--; displayQuestion(); };

    // Menu Navigasi Samping
    elements.btnHome.onclick = () => initializeQuiz();
    elements.btnHistory.onclick = () => setPanel('history-panel');

    // Atur tampilan awal
    translateText();
}

document.addEventListener('DOMContentLoaded', initializeQuiz);