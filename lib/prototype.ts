// Dữ liệu minh họa dành riêng cho prototype local của Mốc 1.
export const occasions = [
  { slug: "cuoc-hop", name: "Cuộc họp", description: "Mở đầu cuộc họp và dẫn dắt cuộc trao đổi." },
  { slug: "buoi-tiec", name: "Buổi tiệc", description: "Nâng ly, gửi lời cảm ơn và chia sẻ niềm vui." },
  { slug: "dam-cuoi", name: "Đám cưới", description: "Lời thưa gửi hai gia đình trong ngày thành hôn." },
] as const;

export type Occasion = (typeof occasions)[number];

export const sample = {
  slug: "dai-dien-nha-trai",
  occasion: "dam-cuoi",
  title: "Phát biểu đại diện nhà trai",
  role: "Đại diện nhà trai",
  targetMinutes: 2,
  summary: "Lời chào hai họ, lời cảm ơn gia đình nhà gái và lời chúc dành cho đôi bạn trẻ.",
  intro: "Dành cho người thay mặt gia đình nhà trai gửi lời chào tới hai họ trong lễ cưới. Đoạn minh họa dưới đây giúp bạn thử đọc và sao chép.",
  outline: ["Chào hai gia đình và các vị khách.", "Gửi lời cảm ơn tới gia đình nhà gái.", "Chúc hai con hạnh phúc."],
  speechText: `Kính thưa ông bà, cô bác hai họ cùng các vị khách quý,

Thay mặt gia đình nhà trai, tôi xin cảm ơn mọi người đã có mặt để chung vui với hai con. Gia đình chúng tôi rất vui vì từ hôm nay, hai bên có thêm những người thân để cùng quan tâm và chia sẻ.

Xin cảm ơn ông bà thông gia đã yêu thương và nuôi dạy con gái mình. Chúc hai con luôn biết lắng nghe nhau, từ những chuyện nhỏ trong mỗi ngày. Chúc ông bà, cô bác thật nhiều sức khỏe. Xin chân thành cảm ơn!`,
  tip: "Bạn có thể gọi tên hai con ở câu chúc cuối và thêm một kỷ niệm ngắn mà cả hai gia đình cùng biết.",
};

export const sampleUrl = `/bai-phat-bieu/${sample.slug}`;
