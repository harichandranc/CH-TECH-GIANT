const apps = [
  {
    id: 1,
    title: {
      en: "World Clock",
      zh: "世界时钟",
      es: "Reloj mundial",
      pt: "Relógio mundial",
      de: "Weltzeituhr",
      ko: "세계 시계",
      ja: "世界時計",
    },
    category: "Utilities",
    description: {
      en: "View the current time across multiple countries and cities with a beautiful and easy-to-use interface.",
      zh: "通过美观且易于使用的界面查看多个国家和城市的当前时间。",
      es: "Consulta la hora actual de varios países y ciudades con una interfaz atractiva y fácil de usar.",
      pt: "Veja a hora atual de vários países e cidades com uma interface bonita e fácil de usar.",
      de: "Sehen Sie die aktuelle Uhrzeit in verschiedenen Ländern und Städten mit einer schönen und benutzerfreundlichen Oberfläche.",
      ko: "아름답고 사용하기 쉬운 인터페이스로 여러 국가와 도시의 현재 시간을 확인하세요.",
      ja: "美しく使いやすいインターフェースで、複数の国や都市の現在時刻を確認できます。",
    },
    image: "/projects/worldclock.webp",
    playStore:
      "https://play.google.com/store/apps/details?id=com.chtechgiant.worldclock",
  },

  {
    id: 2,
    title: {
      en: "File Converter",
      zh: "文件转换器",
      es: "Convertidor de archivos",
      pt: "Conversor de arquivos",
      de: "Dateikonverter",
      ko: "파일 변환기",
      ja: "ファイルコンバーター",
    },
    category: "Utilities",
    description: {
      en: "Convert images, videos, audio, documents, archives, and many more file formats from one app.",
      zh: "在一个应用中转换图片、视频、音频、文档、压缩包及多种文件格式。",
      es: "Convierte imágenes, vídeos, audio, documentos, archivos comprimidos y muchos otros formatos desde una sola aplicación.",
      pt: "Converta imagens, vídeos, áudios, documentos, arquivos compactados e muitos outros formatos em um único aplicativo.",
      de: "Konvertieren Sie Bilder, Videos, Audiodateien, Dokumente, Archive und viele weitere Dateiformate in einer einzigen App.",
      ko: "하나의 앱에서 이미지, 동영상, 오디오, 문서, 압축 파일 및 다양한 파일 형식을 변환하세요.",
      ja: "1つのアプリで、画像、動画、音声、ドキュメント、アーカイブなど、さまざまなファイル形式を変換できます。",
    },
    image: "/projects/fileconverter.webp",
    playStore:
      "https://play.google.com/store/apps/details?id=com.chtechgiant.everything_converter",
  },

  {
    id: 3,
    title: {
      en: "Bulk File Renamer",
      zh: "批量文件重命名",
      es: "Renombrador masivo de archivos",
      pt: "Renomeador de arquivos em massa",
      de: "Massen-Dateiumbenenner",
      ko: "대량 파일 이름 변경",
      ja: "一括ファイル名変更",
    },
    category: "Productivity",
    description: {
      en: "Rename thousands of files instantly using prefixes, suffixes, numbering, replacement rules, and more.",
      zh: "使用前缀、后缀、编号、替换规则等功能快速批量重命名数千个文件。",
      es: "Renombra miles de archivos al instante utilizando prefijos, sufijos, numeración, reglas de reemplazo y mucho más.",
      pt: "Renomeie milhares de arquivos instantaneamente usando prefixos, sufixos, numeração, regras de substituição e muito mais.",
      de: "Benennen Sie Tausende von Dateien sofort mit Präfixen, Suffixen, Nummerierungen, Ersetzungsregeln und vielem mehr um.",
      ko: "접두사, 접미사, 번호 지정, 교체 규칙 등을 사용하여 수천 개의 파일 이름을 빠르게 변경하세요.",
      ja: "接頭辞、接尾辞、連番、置換ルールなどを使って、数千のファイル名を一括ですばやく変更できます。",
    },
    image: "/projects/filerenamer.webp",
    playStore:
      "https://play.google.com/store/apps/details?id=com.chtechgiant.file_name_cleaner",
  },

  {
    id: 4,
    title: {
      en: "Web Codshop",
      zh: "Web Codshop",
      es: "Web Codshop",
      pt: "Web Codshop",
      de: "Web Codshop",
      ko: "Web Codshop",
      ja: "Web Codshop",
    },
    category: "Education",
    description: {
      en: "Marketplace dedicated to website source code, web templates, and professional web development resources.",
      zh: "专注于网站源码、网页模板和专业 Web 开发资源的市场平台。",
      es: "Marketplace dedicado a códigos fuente de sitios web, plantillas web y recursos profesionales para el desarrollo web.",
      pt: "Marketplace dedicado a códigos-fonte de sites, templates web e recursos profissionais para desenvolvimento web.",
      de: "Marktplatz für Website-Quellcode, Webvorlagen und professionelle Ressourcen für die Webentwicklung.",
      ko: "웹사이트 소스 코드, 웹 템플릿 및 전문 웹 개발 리소스를 제공하는 마켓플레이스입니다.",
      ja: "Webサイトのソースコード、Webテンプレート、プロフェッショナルなWeb開発リソースを提供するマーケットプレイスです。",
    },
    image: "/projects/webcodshop.webp",
    playStore:
      "https://play.google.com/store/apps/details?id=com.chtechgiant.webcodshop",
  },

  {
    id: 5,
    title: {
      en: "Invoice Maker",
      zh: "发票制作器",
      es: "Creador de facturas",
      pt: "Criador de faturas",
      de: "Rechnungsersteller",
      ko: "청구서 제작기",
      ja: "請求書作成",
    },
    category: "Business",
    description: {
      en: "Generate professional invoices, quotations, and receipts with PDF export and sharing.",
      zh: "创建专业发票、报价单和收据，并支持导出 PDF 和分享。",
      es: "Crea facturas, presupuestos y recibos profesionales con opciones para exportar y compartir en PDF.",
      pt: "Crie faturas, orçamentos e recibos profissionais com opções de exportação e compartilhamento.",
      de: "Erstellen Sie professionelle Rechnungen, Angebote und Quittungen mit PDF-Export und Freigabefunktionen.",
      ko: "PDF 내보내기 및 공유 기능을 사용하여 전문적인 청구서, 견적서 및 영수증을 만들어 보세요.",
      ja: "PDFへのエクスポートと共有に対応した、プロフェッショナルな請求書、見積書、領収書を作成できます。",
    },
    image: "/projects/invoicemaker.webp",
    playStore:
      "https://play.google.com/store/apps/details?id=com.chtechgiant.invoice_generator_app",
  },

  {
    id: 6,
    title: {
      en: "CGPA & SGPA Calculator",
      zh: "CGPA 和 SGPA 计算器",
      es: "Calculadora de CGPA y SGPA",
      pt: "Calculadora de CGPA e SGPA",
      de: "CGPA- & SGPA-Rechner",
      ko: "CGPA 및 SGPA 계산기",
      ja: "CGPA・SGPA計算機",
    },
    category: "Education",
    description: {
      en: "Calculate semester SGPA and overall CGPA accurately with support for multiple grading systems.",
      zh: "支持多种评分制度，准确计算学期 SGPA 和总 CGPA。",
      es: "Calcula con precisión el SGPA del semestre y el CGPA general con compatibilidad para varios sistemas de calificación.",
      pt: "Calcule com precisão o SGPA do semestre e o CGPA geral com suporte para vários sistemas de avaliação.",
      de: "Berechnen Sie den SGPA eines Semesters und den Gesamt-CGPA präzise mit Unterstützung für verschiedene Bewertungssysteme.",
      ko: "다양한 성적 평가 시스템을 지원하여 학기 SGPA와 전체 CGPA를 정확하게 계산하세요.",
      ja: "複数の成績評価システムに対応し、学期SGPAと総合CGPAを正確に計算できます。",
    },
    image: "/projects/cgpacalculator.webp",
    playStore:
      "https://play.google.com/store/apps/details?id=com.chtechgiant.ch_cgpa_sgpa_calculator",
  },

  
{
  id: 7,
  title: {
    en: "All in One Converter",
    zh: "全能转换器",
    es: "Convertidor Todo en Uno",
    pt: "Conversor Tudo em Um",
    de: "All-in-One-Konverter",
    ko: "올인원 변환기",
    ja: "オールインワン変換ツール",
  },
  category: "Utilities",
  description: {
    en: "Convert documents, images, videos, audio, and text with one powerful app. Enjoy unlimited conversions with no ads.",
    zh: "使用一款强大的应用转换文档、图片、视频、音频和文本。享受无限次转换，无广告干扰。",
    es: "Convierte documentos, imágenes, vídeos, audio y texto con una potente aplicación. Disfruta de conversiones ilimitadas y sin anuncios.",
    pt: "Converta documentos, imagens, vídeos, áudio e texto com um único aplicativo poderoso. Aproveite conversões ilimitadas e sem anúncios.",
    de: "Konvertieren Sie Dokumente, Bilder, Videos, Audio und Text mit einer leistungsstarken App. Genießen Sie unbegrenzte Konvertierungen ohne Werbung.",
    ko: "강력한 앱 하나로 문서, 이미지, 동영상, 오디오 및 텍스트를 변환하세요. 광고 없이 무제한으로 변환할 수 있습니다.",
    ja: "強力なアプリ1つで、ドキュメント、画像、動画、音声、テキストを変換。広告なしで無制限に変換できます。",
  },
  image: "/projects/allinone.webp",
  playStore:
    "https://play.google.com/store/apps/details?id=com.chtechgiant.all_in_one_converter",
},


  {
    id: 8,
    title: {
      en: "Image to PDF Converter",
      zh: "图片转 PDF",
      es: "Convertidor de imagen a PDF",
      pt: "Conversor de imagem para PDF",
      de: "Bild-zu-PDF-Konverter",
      ko: "이미지 PDF 변환기",
      ja: "画像からPDFへの変換",
    },
    category: "Productivity",
    description: {
      en: "Convert images into high-quality PDF documents quickly and easily. Combine multiple images into a single PDF file.",
      zh: "快速轻松地将图片转换为高质量的 PDF 文档。将多张图片合并为一个 PDF 文件。",
      es: "Convierte imágenes en documentos PDF de alta calidad de forma rápida y sencilla. Combina varias imágenes en un solo archivo PDF.",
      pt: "Converta imagens em documentos PDF de alta qualidade de forma rápida e fácil. Combine várias imagens em um único arquivo PDF.",
      de: "Konvertieren Sie Bilder schnell und einfach in hochwertige PDF-Dokumente. Fassen Sie mehrere Bilder in einer einzigen PDF-Datei zusammen.",
      ko: "이미지를 빠르고 간편하게 고품질 PDF 문서로 변환하세요. 여러 이미지를 하나의 PDF 파일로 결합할 수 있습니다.",
      ja: "画像をすばやく簡単に高品質なPDFドキュメントに変換できます。複数の画像を1つのPDFファイルにまとめられます。",
    },
    image: "/projects/img2pdf.webp",
    playStore:
      "https://play.google.com/store/apps/details?id=com.chtechgiant.image_to_pdf_converter",
  },

  {
    id: 9,
    title: {
      en: "PDF Lock Unlock",
      zh: "PDF 加密与解密",
      es: "Bloquear y desbloquear PDF",
      pt: "Bloquear e desbloquear PDF",
      de: "PDF sperren und entsperren",
      ko: "PDF 잠금 및 잠금 해제",
      ja: "PDFロック・ロック解除",
    },
    category: "Utilities",
    description: {

      en: "Lock and unlock PDF files with a password. Protect sensitive documents and securely manage your PDFs with an easy-to-use password protection tool.",

      zh: "使用密码锁定和解锁 PDF 文件。保护敏感文档，控制文件访问权限，并通过简单易用的密码保护工具安全管理 PDF 文件。",

      es: "Bloquea y desbloquea archivos PDF con una contraseña. Protege documentos confidenciales, controla el acceso a tus archivos y administra tus PDF de forma segura con una herramienta fácil de usar.",

      pt: "Bloqueie e desbloqueie arquivos PDF com uma senha. Proteja documentos confidenciais, controle o acesso aos seus arquivos e gerencie seus PDFs com segurança usando uma ferramenta fácil de usar.",

      de: "Sperren und entsperren Sie PDF-Dateien mit einem Passwort. Schützen Sie vertrauliche Dokumente, kontrollieren Sie den Zugriff auf Ihre Dateien und verwalten Sie Ihre PDFs sicher mit einem benutzerfreundlichen Tool.",

      ko: "비밀번호로 PDF 파일을 잠그거나 잠금을 해제하세요. 민감한 문서를 보호하고 파일 접근을 제어하며 사용하기 쉬운 비밀번호 보호 도구로 PDF를 안전하게 관리할 수 있습니다.",

      ja: "パスワードを使用してPDFファイルをロックまたはロック解除できます。機密文書を保護し、ファイルへのアクセスを管理して、使いやすいパスワード保護ツールでPDFを安全に管理できます。",
    },
    image: "/projects/pdf_lock_unlock.webp",
    playStore:
      "https://play.google.com/store/apps/details?id=com.chtechgiant.pdf_lock_unlock",
  },
  {
    id: 10,
    title: {
      en: "Image Compressor",
      zh: "图片压缩器",
      es: "Compresor de imágenes",
      pt: "Compressor de imagens",
      de: "Bildkomprimierer",
      ko: "이미지 압축기",
      ja: "画像圧縮ツール",
    },
    category: "Utilities",
    description: {
      en: "Compress images to reduce file size while maintaining good image quality. Optimize your photos for easier storage and sharing with a simple, easy-to-use image compression tool. Enjoy an ad-free experience.",
      zh: "压缩图片以减小文件大小，同时保持良好的图像质量。使用简单易用的图片压缩工具优化照片，方便存储和分享。享受无广告体验。",
      es: "Comprime imágenes para reducir el tamaño de los archivos manteniendo una buena calidad. Optimiza tus fotos para almacenarlas y compartirlas fácilmente con una herramienta sencilla y fácil de usar. Disfruta de una experiencia sin anuncios.",
      pt: "Comprima imagens para reduzir o tamanho dos arquivos mantendo uma boa qualidade. Otimize suas fotos para armazenar e compartilhar com facilidade usando uma ferramenta simples e fácil de usar. Aproveite uma experiência sem anúncios.",
      de: "Komprimieren Sie Bilder, um die Dateigröße zu reduzieren und dabei eine gute Bildqualität beizubehalten. Optimieren Sie Ihre Fotos für eine einfachere Speicherung und Weitergabe mit einem benutzerfreundlichen Bildkomprimierungstool. Genießen Sie eine werbefreie Nutzung.",
      ko: "좋은 이미지 품질을 유지하면서 파일 크기를 줄이도록 이미지를 압축하세요. 간편하고 사용하기 쉬운 이미지 압축 도구로 사진을 최적화하여 저장과 공유를 편리하게 하세요. 광고 없는 환경을 이용할 수 있습니다.",
      ja: "画像の品質を保ちながらファイルサイズを小さくできます。使いやすい画像圧縮ツールで写真を最適化し、保存や共有を簡単にしましょう。広告なしで利用できます。",
    },
    image: "/projects/image_compressor.webp",
    playStore: "https://play.google.com/store/apps/details?id=com.chtechgiant.image_compressor",
  },
  {
    id: 11,
    title: {
      en: "All Document Viewer",
      zh: "全能文档查看器",
      es: "Visor de documentos",
      pt: "Visualizador de documentos",
      de: "Dokumentenbetrachter",
      ko: "올인원 문서 뷰어",
      ja: "オールインワン文書ビューア",
    },
    category: "Utilities",
    description: {
      en: "View PDF, Word, Excel, PowerPoint, and text files in one convenient app. Open and read your documents offline without an internet connection. Enjoy a simple document viewer with no ads.",
      zh: "在一个便捷的应用中查看 PDF、Word、Excel、PowerPoint 和文本文件。无需连接互联网即可离线打开和阅读文档。享受简单易用的无广告文档查看体验。",
      es: "Abre y consulta archivos PDF, Word, Excel, PowerPoint y de texto en una sola aplicación. Lee tus documentos sin conexión a Internet. Disfruta de un visor de documentos sencillo y sin anuncios.",
      pt: "Visualize arquivos PDF, Word, Excel, PowerPoint e texto em um único aplicativo. Abra e leia seus documentos offline, sem conexão com a internet. Aproveite um visualizador de documentos simples e sem anúncios.",
      de: "Öffnen und lesen Sie PDF-, Word-, Excel-, PowerPoint- und Textdateien in einer praktischen App. Greifen Sie ohne Internetverbindung offline auf Ihre Dokumente zu. Genießen Sie einen einfachen Dokumentenbetrachter ohne Werbung.",
      ko: "하나의 편리한 앱에서 PDF, Word, Excel, PowerPoint 및 텍스트 파일을 열고 확인하세요. 인터넷 연결 없이 문서를 오프라인으로 읽을 수 있습니다. 광고 없는 간편한 문서 뷰어를 이용해 보세요.",
      ja: "PDF、Word、Excel、PowerPoint、テキストファイルを1つの便利なアプリで表示できます。インターネット接続なしで文書をオフラインで開いて読めます。広告のないシンプルな文書ビューアをご利用ください。",
    },
    image: "/projects/all_document_viewer.webp",
    playStore: "https://play.google.com/store/apps/details?id=com.chtechgiant.all_document_viewer",
  },
];

export default apps;