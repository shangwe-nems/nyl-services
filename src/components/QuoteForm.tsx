import {
  Button,
  Checkbox,
  Divider,
  Grid,
  Select,
  TextInput,
  Textarea,
} from "@mantine/core";
import { toast } from "react-toastify";

const QuoteForm = ({
  handleClose,
}: {
  handleClose: () => void;
}): JSX.Element => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const values = {
      full_name: e.target.full_name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      city: e.target.city.value,
      message: e.target.message.value,
      evaluation: e.target.evaluation.value,
      installation: e.target.installation.value,
      maintenance: e.target.maintenance.value,
      livraison: e.target.livraison.value,
      autre: e.target.autre.value,
      urgency: e.target.urgency.value,
    };

    const requestOptions = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    };

    fetch(
      "https://email-api-mjum.onrender.com/email/quote",
      requestOptions
    ).then((response) => {
      if (response.status === 201) {
        toast("Votre requete a été envoyé avec succés");
        e.target.reset();
        handleClose();
      }
    });
  };

  return (
    <div className="quote-form">
      <form onSubmit={handleSubmit}>
        <Grid className="input-check">
          <Grid.Col span={12}>
            <h4>Formulaire de demande de devis</h4>
            <p>
              Demandez un devis pour obtenir une tarification personnalisée.
              Veuillez prendre un moment pour remplir le formulaire.
            </p>
            <Divider />
          </Grid.Col>
          <Grid.Col span={12}>
            <Checkbox label="Evaluation" name="evaluation" />
            <Checkbox label="Installation" name="installation" />
            <Checkbox label="Maintenance" name="maintenance" />
            <Checkbox label="Livraison" name="livraison" />
            <Checkbox label="Autre" name="autre" />
          </Grid.Col>
          <Grid.Col span={12}>
            <Textarea
              label="Veuillez nous fournir toute information que vous jugez importante"
              name="message"
            />
          </Grid.Col>
          <Grid.Col span={12}>
            <Select
              data={["Critique", "Majeur", "Moyen", "Mineur"]}
              label="Veuillez indiquer l'urgence de votre demande"
              name="urgency"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              type="text"
              placeholder="Votre nom complet*"
              name="full_name"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              type="text"
              placeholder="Ville*"
              style={{ width: "49%" }}
              name="city"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              type="text"
              placeholder="Numéro de téléphone*"
              name="phone"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput type="text" placeholder="Adresse email" name="email" />
          </Grid.Col>
          <Grid.Col span={12}>
            <Button type="submit">Envoyer message</Button>
          </Grid.Col>
        </Grid>
      </form>
    </div>
  );
};

export default QuoteForm;
