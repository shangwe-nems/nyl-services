import {
  Button,
  Checkbox,
  Divider,
  Grid,
  Select,
  TextInput,
  Textarea,
} from "@mantine/core";

const QuoteForm = (): JSX.Element => {
  return (
    <div className="quote-form">
      <form>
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
            <Checkbox label="Evaluation" />
            <Checkbox label="Installation" />
            <Checkbox label="Maintenance" />
            <Checkbox label="Livraison" />
            <Checkbox label="Autre" />
          </Grid.Col>
          <Grid.Col span={12}>
            <Textarea label="Veuillez nous fournir toute information que vous jugez importante" />
          </Grid.Col>
          <Grid.Col span={12}>
            <Select
              data={["Critique", "Majeur", "Moyen", "Mineur"]}
              label="Veuillez indiquer l'urgence de votre demande"
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput type="text" placeholder="Votre nom complet*" />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput
              type="text"
              placeholder="Ville*"
              style={{ width: "49%" }}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput type="text" placeholder="Numero de téléphone*" />
          </Grid.Col>
          <Grid.Col span={6}>
            <TextInput type="text" placeholder="Adresse email" />
          </Grid.Col>
          <Grid.Col span={12}>
            <Button>Envoyer message</Button>
          </Grid.Col>
        </Grid>
        {/* <div className="input-row">
          
          
        </div>
        <div className="input-row">
          
          
        </div>

        <div className="input_row">

        </div> */}
      </form>
    </div>
  );
};

export default QuoteForm;
