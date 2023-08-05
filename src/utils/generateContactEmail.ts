import Mailgen from "mailgen";

export const generateContactEmail = (data: {
  full_name: string;
  verification_code: number;
}) => {
  const MailGenerator = new Mailgen({
    theme: "",
    product: {
      name: "Nyl Services",
      link: "https://www.nylservices.com",
      logo: "https://res.cloudinary.com/dsfclhjy6/image/upload/v1687014290/logo_1_btku9h.png",
      logoHeight: "64px",
      copyright: `<p style="font-size: 14px; font-family: Bahnschrift, sans-serif; font-weight: 400; color: #000000;">Copyright © ${new Date().getFullYear()} Nyl Services. All rights reserved.</p>`,
    },
  });

  const response = {
    body: {
      title: `<p style="font-size: 20px; font-family: Bahnschrift; font-weight: 400; color: #000000;">Dear contact ${
        data.full_name.split(" ")[0]
      },</p>`,
      greeting: false,
      signature: false,
      intro: [
        `<p style="font-size: 16px; font-family: 'Helvetica Neue',Helvetica,Arial,sans-serif;">Thanks for signing up for Yana Services. We're very excited to have you onboard. You need to verify your account by typing in the 5 digit-code below: </p>`,
        `<p style="font-size: 20px; font-weight: 600; letter-spacing: 3.6px; color: #000000; font-family: 'Helvetica Neue',Helvetica,Arial,sans-serif;">${data.verification_code}</p>`,
        `<p style="font-size: 16px; font-family: 'Helvetica Neue',Helvetica,Arial,sans-serif;">Need help, or have questions? Just reply to this email, we'd love to help.</p>`,
      ],
    },
  };

  const mail = MailGenerator.generate(response);

  return mail;
};
