import { PRIVACY_CONTROLLER as C } from "@/lib/legal/controller";

/**
 * Privacy Policy text, one component per locale (same pattern as terms-content.tsx). Every statement in the automated-decision section is
 * backed by a row in docs/automated-decision-audit.md; update that file and this one together.
 * No retention periods are stated because no code sets any (see the audit, section E).
 */

export function PrivacyEn() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p className="text-sm text-slate-600">Last updated: 11 December 2026</p>

      <h2>1. Who we are and how to contact us</h2>
      <p>
        This policy covers logivisa.com and its tools, operated by LogiVisa (&quot;we&quot;). We are responsible for
        the personal information described here.
      </p>
      <ul>
        {C.legalName && <li>Entity: {C.legalName}</li>}
        {C.abn && <li>ABN: {C.abn}</li>}
        <li>Location: {C.location}</li>
        <li>
          Contact: <a href={`mailto:${C.contactEmail}`}>{C.contactEmail}</a>
        </li>
      </ul>

      <h2>2. Personal information we collect</h2>
      <ul>
        <li>
          <strong>Quick check and report forms:</strong> name, email address, age, passport country, current country,
          occupation, English test level, qualification level (and whether it was completed in Australia or a regional
          area), years of onshore and offshore work experience, annual salary, partner or family sponsor status,
          estimated budget, timeline, main goal, preferred visa, biggest concern, and, for students, course details.
          We also store the IP address used when a report is created.
        </li>
        <li>
          <strong>Chat messages and tool inputs:</strong> what you type into the assistants, and the CV text or
          documents (for example a passport or English test result) you paste or upload to our CV and document tools.
        </li>
        <li>
          <strong>Guide downloads and contact forms:</strong> name, email address and your message.
        </li>
        <li>
          <strong>Payments:</strong> email address and what you bought. Card details are entered with Stripe and do
          not pass through our servers.
        </li>
        <li>
          <strong>Analytics:</strong> only if you accept the analytics choice. Google Analytics and the Meta Pixel
          receive page-view information; we do not send them your name, email, answers or report links.
        </li>
      </ul>

      <h2>3. Who receives it</h2>
      <ul>
        <li>Resend sends our emails (your name, email address and report link).</li>
        <li>Stripe processes payments.</li>
        <li>Our database and hosting providers store the information described above.</li>
        <li>OpenAI processes the inputs listed in section 4.</li>
        <li>
          A registered migration agent receives your name, email address, phone number and report only if you tick the
          consent box that names that agent. You can withdraw consent with the link in your report email.
        </li>
      </ul>
      <p>
        Some of these providers, including OpenAI, process information outside Australia. We keep personal
        information for as long as needed to provide the service, or until we receive your deletion request at{" "}
        <a href="mailto:hello@logivisa.com">hello@logivisa.com</a>.
      </p>

      <h2 id="automated-decisions">4. Automated Decision-Making and Use of AI (APP 1.7–1.9)</h2>
      <p>
        Some of our tools use your personal information in computer programs that make, or help us and you make,
        decisions that can affect your plans. This section says which.
      </p>

      <h3>4.1 Kinds of personal information used</h3>
      <p>
        The programs use the answers you enter in the quick check: age, passport country, current country, occupation,
        English level, qualification level, whether the qualification was awarded in Australia or a regional area,
        onshore and offshore work experience, salary, partner or family sponsor status, budget, timeline and goals. The
        AI tools use your chat messages, your CV text, uploaded documents, and, in the report assistant, your occupation,
        age, current country and points estimate (not your name or email address).
      </p>

      <h3>4.2 Decisions made solely by computer programs</h3>
      <p>These results are produced by fixed rules, with no person involved:</p>
      <ul>
        <li>Your estimated skilled-migration points and the points-gap actions.</li>
        <li>
          Whether each visa pathway shows as eligible, not eligible now, conditional or needing a further step, the
          pathway ranking, and flags that block a pathway (for example an age limit or no valid English test).
        </li>
        <li>An intent score and High, Moderate or Low intent label for your enquiry.</li>
        <li>
          An internal Hot, Warm or Cold tier based on your points, occupation eligibility, age and English level. A
          Cold tier (which includes everyone aged 45 or over or with no valid English test) means we send no follow-up
          alert to our team; Hot and Warm send one.
        </li>
        <li>
          The VALID, EXPIRED or MISMATCH status in our document analyser, which compares the dates and scores read from
          your document with the details you typed.
        </li>
      </ul>

      <h3>4.3 Decisions substantially assisted by computer programs</h3>
      <ul>
        <li>
          Answers from the assistants (report assistant, knowledge chat and the assistant page) that you may use when
          planning or talking to a migration agent.
        </li>
        <li>The occupation code and confidence suggested by the ANZSCO classifier, and the match results of the ANZSCO matcher.</li>
        <li>
          The readiness report and the summary an agent sees if you consent to a referral. The agent report is labelled
          as an automated summary of what you entered, not reviewed or assessed by a migration agent.
        </li>
      </ul>

      <h3>4.4 AI providers and how your inputs are handled</h3>
      <p>
        We use OpenAI&apos;s API for the assistants, the CV tools and the document analyser. We send OpenAI your chat
        messages, CV text, uploaded documents and the details listed in section 4.1 for that tool, so its model can
        produce a response. OpenAI handles that information under its API terms. We do not use any other AI provider.
        The scoring and ranking in section 4.2 run on our own servers and in your browser, without an AI model. Do not
        paste or upload information you do not want sent to OpenAI.
      </p>

      <h3>4.5 Information only, and how to ask for human review</h3>
      <p>
        These outputs are informational readiness assessments. They are not immigration advice or legal advice, and
        they do not decide any visa application: only the Department of Home Affairs does. If you think a result is
        wrong, or you want a person to look at it, or you want information we hold corrected, email{" "}
        <a href="mailto:hello@logivisa.com">hello@logivisa.com</a> with your report link or the details you entered.
        For advice on your own situation, speak to a registered migration agent (MARA) or an Australian legal
        practitioner.
      </p>

      <h2>5. Access, correction and complaints</h2>
      <p>
        You can ask us for access to or correction of your personal information at{" "}
        <a href="mailto:hello@logivisa.com">hello@logivisa.com</a>. If you are not satisfied with our response, you can
        complain to the Office of the Australian Information Commissioner (oaic.gov.au).
      </p>
    </>
  );
}

export function PrivacyTr() {
  return (
    <>
      <h1>Gizlilik Politikası</h1>
      <p className="text-sm text-slate-600">Son güncelleme: 11 Aralık 2026</p>

      <h2>1. Biz kimiz ve bize nasıl ulaşırsınız</h2>
      <p>
        Bu politika, LogiVisa (&quot;biz&quot;) tarafından işletilen logivisa.com ve araçlarını kapsar. Burada anlatılan
        kişisel bilgilerden biz sorumluyuz.
      </p>
      <ul>
        {C.legalName && <li>Kuruluş: {C.legalName}</li>}
        {C.abn && <li>ABN: {C.abn}</li>}
        <li>Konum: Brisbane, Queensland, Avustralya</li>
        <li>
          İletişim: <a href={`mailto:${C.contactEmail}`}>{C.contactEmail}</a>
        </li>
      </ul>

      <h2>2. Topladığımız kişisel bilgiler</h2>
      <ul>
        <li>
          <strong>Hızlı kontrol ve rapor formları:</strong> ad, e-posta adresi, yaş, pasaport ülkesi, bulunduğunuz ülke,
          meslek, İngilizce sınav seviyesi, eğitim seviyesi (ve Avustralya&apos;da ya da bölgesel bir alanda tamamlanıp
          tamamlanmadığı), Avustralya içi ve dışı iş deneyimi yılları, yıllık maaş, partner veya aile sponsoru durumu,
          tahmini bütçe, zaman çizelgesi, ana hedef, tercih edilen vize, en büyük endişe ve öğrenciler için kurs
          bilgileri. Rapor oluşturulurken kullanılan IP adresini de saklarız.
        </li>
        <li>
          <strong>Sohbet mesajları ve araç girdileri:</strong> asistanlara yazdıklarınız ile CV ve belge araçlarımıza
          yapıştırdığınız veya yüklediğiniz CV metni ya da belgeler (örneğin pasaport veya İngilizce sınav sonucu).
        </li>
        <li>
          <strong>Rehber indirmeleri ve iletişim formları:</strong> ad, e-posta adresi ve mesajınız.
        </li>
        <li>
          <strong>Ödemeler:</strong> e-posta adresi ve satın aldığınız ürün. Kart bilgileri Stripe&apos;ta girilir,
          sunucularımızdan geçmez.
        </li>
        <li>
          <strong>Analitik:</strong> yalnızca analitik tercihini kabul ederseniz. Google Analytics ve Meta Pixel sayfa
          görüntüleme bilgisi alır; onlara adınızı, e-postanızı, yanıtlarınızı veya rapor bağlantılarınızı göndermeyiz.
        </li>
      </ul>

      <h2>3. Kimler alır</h2>
      <ul>
        <li>Resend e-postalarımızı gönderir (adınız, e-posta adresiniz ve rapor bağlantınız).</li>
        <li>Stripe ödemeleri işler.</li>
        <li>Veritabanı ve barındırma sağlayıcılarımız yukarıda anlatılan bilgileri saklar.</li>
        <li>OpenAI, 4. bölümde sıralanan girdileri işler.</li>
        <li>
          Kayıtlı bir göçmenlik danışmanı; adınızı, e-posta adresinizi, telefon numaranızı ve raporunuzu yalnızca o
          danışmanın adının geçtiği onay kutusunu işaretlerseniz alır. Onayı rapor e-postanızdaki bağlantıyla geri
          çekebilirsiniz.
        </li>
      </ul>
      <p>
        Bu sağlayıcıların bir kısmı, OpenAI dahil, bilgileri Avustralya dışında işler. Kişisel bilgileri hizmeti sunmak için
        gerekli olduğu sürece veya <a href="mailto:hello@logivisa.com">hello@logivisa.com</a> üzerinden silme talebinizi
        alana kadar saklarız.
      </p>

      <h2 id="automated-decisions">4. Otomatik Karar Verme ve Yapay Zekâ Kullanımı (APP 1.7–1.9)</h2>
      <p>
        Bazı araçlarımız kişisel bilgilerinizi, planlarınızı etkileyebilecek kararları veren veya bizim ve sizin bu
        kararları vermemize yardımcı olan bilgisayar programlarında kullanır. Bu bölüm hangileri olduğunu söyler.
      </p>

      <h3>4.1 Kullanılan kişisel bilgi türleri</h3>
      <p>
        Programlar, hızlı kontrolde girdiğiniz yanıtları kullanır: yaş, pasaport ülkesi, bulunduğunuz ülke, meslek,
        İngilizce seviyesi, eğitim seviyesi, eğitimin Avustralya&apos;da veya bölgesel bir alanda verilip verilmediği,
        Avustralya içi ve dışı iş deneyimi, maaş, partner veya aile sponsoru durumu, bütçe, zaman çizelgesi ve hedefler.
        Yapay zekâ araçları sohbet mesajlarınızı, CV metninizi, yüklediğiniz belgeleri ve rapor asistanında mesleğinizi, yaşınızı,
        bulunduğunuz ülkeyi ve puan tahminizi kullanır (adınızı veya e-posta adresinizi değil).
      </p>

      <h3>4.2 Yalnızca bilgisayar programlarının verdiği kararlar</h3>
      <p>Bu sonuçlar, hiçbir insan devreye girmeden sabit kurallarla üretilir:</p>
      <ul>
        <li>Tahmini nitelikli göç puanınız ve puan açığını kapatma adımları.</li>
        <li>
          Her vize yolunun uygun, şu an uygun değil, koşullu veya ek adım gerekli olarak görünmesi, yol sıralaması ve bir
          yolu engelleyen işaretler (örneğin yaş sınırı veya geçerli İngilizce sınavının olmaması).
        </li>
        <li>Talebiniz için bir niyet puanı ve Yüksek, Orta veya Düşük niyet etiketi.</li>
        <li>
          Puanınıza, meslek uygunluğunuza, yaşınıza ve İngilizce seviyenize dayalı iç Sıcak, Ilık veya Soğuk kademesi.
          Soğuk kademe (45 yaş ve üzeri olanlar ya da geçerli İngilizce sınavı olmayanlar dahil) ekibimize takip uyarısı
          gönderilmemesi demektir; Sıcak ve Ilık kademe uyarı gönderir.
        </li>
        <li>
          Belge analizörümüzdeki GEÇERLİ, SÜRESİ DOLMUŞ veya UYUŞMAZLIK durumu; belgenizden okunan tarih ve puanları
          sizin yazdığınız bilgilerle karşılaştırır.
        </li>
      </ul>

      <h3>4.3 Bilgisayar programlarının büyük ölçüde desteklediği kararlar</h3>
      <ul>
        <li>
          Planlama yaparken veya bir göçmenlik danışmanıyla görüşürken kullanabileceğiniz asistan yanıtları (rapor
          asistanı, bilgi sohbeti ve asistan sayfası).
        </li>
        <li>ANZSCO sınıflandırıcının önerdiği meslek kodu ve güven oranı ile ANZSCO eşleştiricinin eşleşme sonuçları.</li>
        <li>
          Hazırlık raporu ve yönlendirme için onay verirseniz danışmanın gördüğü özet. Danışman raporu, girdiğiniz
          bilgilerin otomatik özeti olarak etiketlenir; bir göçmenlik danışmanı tarafından incelenmemiş veya
          değerlendirilmemiştir.
        </li>
      </ul>

      <h3>4.4 Yapay zekâ sağlayıcıları ve girdilerinizin işlenmesi</h3>
      <p>
        Asistanlar, CV araçları ve belge analizörü için OpenAI&apos;nin API&apos;sini kullanıyoruz. Modelin yanıt
        üretebilmesi için OpenAI&apos;ye sohbet mesajlarınızı, CV metninizi, yüklediğiniz belgeleri ve ilgili araç için
        4.1&apos;de sayılan bilgileri göndeririz. OpenAI bu bilgileri API şartları kapsamında işler. Başka bir yapay zekâ
        sağlayıcısı kullanmıyoruz. 4.2&apos;deki puanlama ve sıralama, yapay zekâ modeli olmadan kendi sunucularımızda ve
        tarayıcınızda çalışır. OpenAI&apos;ye gönderilmesini istemediğiniz bilgileri yapıştırmayın veya yüklemeyin.
      </p>

      <h3>4.5 Yalnızca bilgi amaçlıdır ve insan incelemesi nasıl istenir</h3>
      <p>
        Bu çıktılar bilgilendirme amaçlı hazırlık değerlendirmeleridir. Göçmenlik tavsiyesi veya hukuki tavsiye değildir
        ve hiçbir vize başvurusunu belirlemez; bunu yalnızca İçişleri Bakanlığı (Department of Home Affairs) yapar. Bir
        sonucun yanlış olduğunu düşünüyorsanız, bir insanın bakmasını istiyorsanız veya elimizdeki bilgilerin
        düzeltilmesini istiyorsanız rapor bağlantınızı veya girdiğiniz bilgileri ekleyerek{" "}
        <a href="mailto:hello@logivisa.com">hello@logivisa.com</a> adresine yazın. Kendi durumunuzla ilgili tavsiye için
        kayıtlı bir göçmenlik danışmanıyla (MARA) veya Avustralya&apos;da bir hukuk uzmanıyla görüşün.
      </p>

      <h2>5. Erişim, düzeltme ve şikâyet</h2>
      <p>
        Kişisel bilgilerinize erişim veya düzeltme için <a href="mailto:hello@logivisa.com">hello@logivisa.com</a>{" "}
        adresinden bize yazabilirsiniz. Yanıtımızdan memnun kalmazsanız Avustralya Bilgi Komiserliği&apos;ne (OAIC,
        oaic.gov.au) şikâyet edebilirsiniz.
      </p>
    </>
  );
}

export function PrivacyZh() {
  return (
    <>
      <h1>隐私政策</h1>
      <p className="text-sm text-slate-600">最后更新：2026 年 12 月 11 日</p>

      <h2>1. 我们是谁以及如何联系我们</h2>
      <p>本政策适用于由 LogiVisa（&ldquo;我们&rdquo;）运营的 logivisa.com 及其工具。我们对此处所述的个人信息负责。</p>
      <ul>
        {C.legalName && <li>主体：{C.legalName}</li>}
        {C.abn && <li>ABN：{C.abn}</li>}
        <li>地点：澳大利亚昆士兰州布里斯班</li>
        <li>
          联系方式：<a href={`mailto:${C.contactEmail}`}>{C.contactEmail}</a>
        </li>
      </ul>

      <h2>2. 我们收集的个人信息</h2>
      <ul>
        <li>
          <strong>快速检查和报告表单：</strong>姓名、电子邮件、年龄、护照国家、当前所在国家、职业、英语考试水平、学历（以及是否在澳大利亚或偏远地区完成）、境内外工作年限、年薪、伴侣或家庭担保情况、预算、时间安排、主要目标、首选签证、最大顾虑，学生还包括课程信息。创建报告时使用的 IP 地址也会被保存。
        </li>
        <li>
          <strong>聊天消息和工具输入：</strong>您在助手中输入的内容，以及您粘贴或上传到我们简历和文件工具中的简历文本或文件（例如护照或英语成绩单）。
        </li>
        <li>
          <strong>指南下载和联系表单：</strong>姓名、电子邮件和您的留言。
        </li>
        <li>
          <strong>付款：</strong>电子邮件和所购买的商品。银行卡信息在 Stripe 输入，不经过我们的服务器。
        </li>
        <li>
          <strong>分析：</strong>仅在您接受分析选项后。Google Analytics 和 Meta Pixel 接收页面浏览信息；我们不会向它们发送您的姓名、电子邮件、答案或报告链接。
        </li>
      </ul>

      <h2>3. 谁会收到</h2>
      <ul>
        <li>Resend 发送我们的邮件（您的姓名、电子邮件和报告链接）。</li>
        <li>Stripe 处理付款。</li>
        <li>我们的数据库和托管服务商存储上述信息。</li>
        <li>OpenAI 处理第 4 节列出的输入。</li>
        <li>
          只有当您勾选写明某位注册移民代理姓名的同意框时，该代理才会收到您的姓名、电子邮件、电话和报告。您可以通过报告邮件中的链接撤回同意。
        </li>
      </ul>
      <p>其中一些服务商（包括 OpenAI）在澳大利亚境外处理信息。我们在提供服务所需期间内保存个人信息，或直到通过 <a href="mailto:hello@logivisa.com">hello@logivisa.com</a> 收到您的删除请求为止。</p>

      <h2 id="automated-decisions">4. 自动化决策与 AI 的使用（APP 1.7–1.9）</h2>
      <p>我们的部分工具会在计算机程序中使用您的个人信息，这些程序会做出或协助我们和您做出可能影响您规划的决定。本节说明具体是哪些。</p>

      <h3>4.1 使用的个人信息类型</h3>
      <p>
        程序使用您在快速检查中填写的答案：年龄、护照国家、当前所在国家、职业、英语水平、学历、学历是否在澳大利亚或偏远地区取得、境内外工作年限、薪资、伴侣或家庭担保情况、预算、时间安排和目标。AI 工具使用您的聊天消息、简历文本、上传的文件，报告助手还会使用您的职业、年龄、当前所在国家和积分估算（不包括姓名或电子邮件）。
      </p>

      <h3>4.2 完全由计算机程序做出的决定</h3>
      <p>以下结果由固定规则生成，无人工参与：</p>
      <ul>
        <li>您的技术移民积分估算和提分行动。</li>
        <li>各签证路径显示为符合、目前不符合、有条件或需进一步步骤，路径排序，以及阻止某条路径的标记（例如年龄上限或没有有效英语成绩）。</li>
        <li>您咨询的意向分数及高、中、低意向标签。</li>
        <li>
          基于积分、职业资格、年龄和英语水平的内部热、温、冷分级。冷级（包括 45 岁及以上或没有有效英语成绩的所有人）表示不会向我们团队发送跟进提醒；热级和温级会发送。
        </li>
        <li>文件分析器中的有效、已过期或不一致状态，它将从您的文件中读取的日期和分数与您填写的信息进行比较。</li>
      </ul>

      <h3>4.3 主要由计算机程序辅助的决定</h3>
      <ul>
        <li>助手的回答（报告助手、知识聊天和助手页面），您可能在规划或与移民代理沟通时用到。</li>
        <li>ANZSCO 分类器建议的职业代码和置信度，以及 ANZSCO 匹配器的匹配结果。</li>
        <li>准备度报告，以及您同意转介时代理看到的摘要。代理报告被标注为根据您填写信息自动生成的摘要，未经移民代理审阅或评估。</li>
      </ul>

      <h3>4.4 AI 服务商及您的输入如何处理</h3>
      <p>
        助手、简历工具和文件分析器使用 OpenAI 的 API。为了让模型生成回答，我们会向 OpenAI 发送您的聊天消息、简历文本、上传的文件以及该工具在 4.1 中列出的信息。OpenAI 根据其 API 条款处理这些信息。我们不使用其他 AI 服务商。4.2 中的评分和排序在我们自己的服务器和您的浏览器中运行，不使用 AI 模型。请勿粘贴或上传您不希望发送给 OpenAI 的信息。
      </p>

      <h3>4.5 仅供参考，以及如何要求人工复核</h3>
      <p>
        这些输出是信息性的准备度评估，不是移民建议或法律建议，也不决定任何签证申请，只有内政部（Department of Home Affairs）才能决定。如果您认为结果有误、希望由人工查看，或希望更正我们持有的信息，请附上报告链接或您填写的信息发送邮件至{" "}
        <a href="mailto:hello@logivisa.com">hello@logivisa.com</a>。关于您自己的情况，请咨询注册移民代理（MARA）或澳大利亚执业律师。
      </p>

      <h2>5. 查阅、更正和投诉</h2>
      <p>
        您可以通过 <a href="mailto:hello@logivisa.com">hello@logivisa.com</a> 要求查阅或更正您的个人信息。如果您对我们的回复不满意，可以向澳大利亚信息专员办公室（OAIC，oaic.gov.au）投诉。
      </p>
    </>
  );
}
