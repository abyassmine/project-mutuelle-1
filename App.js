import React, { useState } from "react";
import { FaHospitalAlt } from 'react-icons/fa';
import { FaGlasses } from 'react-icons/fa';
import { FaTooth } from 'react-icons/fa';
import { FaStethoscope } from 'react-icons/fa';
import { FaPills  } from 'react-icons/fa';
import { FaCheck } from 'react-icons/fa';

import "./App.css";
import SendSMS from "./SendSMS";
const Stepper = ({ currentStep }) => (
  <div className="stepper-wrapper">
    <div className="stepper">
      {[1, 2, 3].map((step) => (
        <div
          key={step}
          className={`step ${currentStep === step ? "active" : ""} ${
            currentStep > step ? "completed" : ""
          }`}
        >
          {currentStep > step ? <FaCheck /> : step}
        </div>
      ))}
    </div>
  </div>
);
const App = () => {
  const [step, setStep] = useState(1);
  
  const [hoveredPrevoyance, setHoveredPrevoyance] = useState(null);
  const [selectedFormType, setSelectedFormType] = useState(""); // "mutuelle" or "prevoyance"
  const [selectedOption, setSelectedOption] = useState("Moi");
  const [contractDate, setContractDate] = useState("2025-06-19");
  const [gender, setGender] = useState("Madame");
  const [selectedPrevoyance, setSelectedPrevoyance] = useState(null);
  const displayedGender = gender === "Madame" ? "Femme" : gender === "Monsieur" ? "Homme" : gender;
  const prevoyanceOptions = ["IJH", "Soutien financier", "Multi accident", "OBSEQUES"];
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    prenom: "",
    nom: "",
    codePostal: "",
    telephone: "",
    email: "",
    naissance: "",
    profession: "",
    regime: "",
    typePret: "",
    montantPret: "",
    dateMensualite: "",
    banque: "",
    // ✅ NEW combined duration input
    duree: "",
    dureeUnite: "Mois", // or "Années"
  });
  

  const [sliders, setSliders] = useState({
    
    hospitalisation: 0,
    optique: 0,
    dentaire: 0,
    soins: 0,
    pharmacie: 0,
   
  });

  const [checkboxes, setCheckboxes] = useState({
    rappel: false,
    partenaires: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSliderChange = (type, value) => {
    setSliders((prev) => ({ ...prev, [type]: Number(value) }));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setCheckboxes((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = async () => {
    if (!checkboxes.rappel) return; // consent required
  
    const payload = {
      ...formData,
      selectedFormType,
      selectedOption,
      contractDate,
      gender,
      selectedPrevoyance,
      sliders,
      checkboxes,
    };
  
    console.log("Payload envoyé :", payload);
  
    setLoading(true);     // start loading
    setStep(3);           // optimistic UI: go to thank-you page immediately
  
    try {
      const res = await fetch("http://localhost:9001/api/form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
  
      if (!res.ok) {
        alert("Erreur lors de l'envoi du formulaire (HTTP " + res.status + ")");
        setStep(2); // go back to form
      }
    } catch (err) {
      console.error(err);
      alert("Impossible de contacter le serveur.");
      setStep(2); // go back to form
    } finally {
      setLoading(false);
    }
  };
  


  const iconMap = {
    hospitalisation: <FaHospitalAlt className="slider-icon" />,
    optique: <FaGlasses className="slider-icon" />,
    dentaire: <FaTooth className="slider-icon" />,
    soins: <FaStethoscope className="slider-icon" />,
    pharmacie: <FaPills className="slider-icon" />,
  };
  
  const reimbursementLabels = {
    hospitalisation: ["Aucune prise en charge", "Faible", "Moyenne", "Élevé"],
    optique: ["Aucune prise en charge", "Faible", "Moyenne", "Élevé"],
    dentaire: ["Aucune prise en charge", "Faible", "Moyenne", "Élevé"],
    soins: ["Aucune prise en charge", "Faible", "Moyenne", "Élevé"],
    pharmacie: ["Aucune prise en charge", "Faible", "Moyenne", "Élevé"],
  };
  const descriptions  = {
    IJH: `- Contribuer à amortir le coût d’une hospitalisation et de ses conséquences. Indemnité forfaitaire par jour en cas d’accident, de maladie ou de maternité, permettant de couvrir les dépenses liées à son hospitalisation.
  - 10 niveaux d’indemnités allant de 20€ à 150€ par jour doublé en cas d’accident
  - De nombreux services pour vous aider au quotidien : aide ménagère, livraison de médicaments à domicile, frais de transports et d’hébergement pour les proches, un accompagnement complet en cas d’immobilisation Transport et garde de vos enfants, soutien scolaire, prise en charge des animaux de compagnie.`,
  
    "Soutien financier": `- Versement d'une indemnité mensuelle suite à une Perte d'Emploi liée à un licenciement ou suite à une Incapacité Temporaire totale de Travail 
  - De 100€ à 1 000€ au choix pour une période de 6 mois ou 12 mois au choix. Jusqu’à 24 mois d’indemnisation au maximum.
  - Assistance en cas de perte d’emploi : retour à l’emploi, transport pour les entretiens d’embauche, garde des enfants pendant les entretiens d’embauche …`,
  
    "Multi accident": `- Protéger nos clients contre les accidents de la vie privée (chute, brûlure, coupure, intoxication, etc.) ayant engendré des dommages corporels, voire le décès
  - Capital décès accidentel (jusqu’à 60 000 €), capital infirmité permanente (jusqu’à 60 000 €), une indemnité journalière hospitalière (jusqu’à 60 €), un capital fractures/ brûlures (jusqu’à 500 €)
  - Minimiser les conséquences financières que peuvent provoquer les accidents
  - Capital décès accidentel, capital infirmité permanente accidentelle, indemnité journalière hospitalière en cas d’hospitalisation par accident, capital fractures/brûlures`,
  
    OBSEQUES: `- Garantit le versement d’un capital au(x) bénéficiaire(s) désigné(s) lors du décès de l’assuré jusqu’à 12000€
  - Défini en fonction de l’option choisie par l’adhérent, libre de conclure avec l’opérateur funéraire de son choix, au moment où il le juge opportun.
  - Aucun examen médical ni questionnaire de santé demandé à la souscription ,capital versé au bénéficiaire sous 48h, cotisation fixe pendant toute la durée du contrat Assistance étendue incluse dès la souscription au contrat , aucun frais de dossier`,
  };
  
  // STEP 1 — Choice
  if (step === 1) {
    return (
      
      <div className="form-wrapper">
        <Stepper currentStep={step} />
        <div className="welcome-box">
        <img src="/AssureMoi.png" alt="AssureMoi Logo" className="logo" />
      <h1 className="big-welcome">Bienvenue sur notre simulateur !</h1>
          <p className="welcome-subtext">Veuillez choisir une option</p>
          <div className="choice-buttons">
            <button className="choice-btn colored" onClick={() => { setSelectedFormType("mutuelle"); setStep(2); }}>
              Une mutuelle
            </button>
            <button className="choice-btn colored" onClick={() => { setSelectedFormType("prevoyance"); setStep(2); }}>
              Une prévoyance santé
            </button>
            <button className="choice-btn colored" onClick={() => { setSelectedFormType("emprunteur"); setStep(2); }}>
              Garantie emprunteur
            </button>
          </div>
        </div>
        
      </div>
    );
  }
  if (step === 2 && selectedFormType === "emprunteur") {
    return (
      <div className="form-wrapper">
      <Stepper currentStep={step} />

      <div className="contract-form">
      <img src="/AssureMoi.png" alt="AssureMoi Logo" className="logo" />
        <h2>À propos de vous :</h2>

        <label className="question">Civilité <span className="required">*</span></label>
        <div className="options-grid small">
          {["Madame", "Monsieur"].map((opt) => (
            <button
              key={opt}
              className={`option-btn ${gender === opt ? "selected" : ""}`}
              onClick={() => setGender(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        <label className="question">Prénom <span className="required">*</span></label>
        <input
          type="text"
          name="prenom"
          className="text-input"
          value={formData.prenom}
          onChange={handleChange}
          placeholder="Marie"
        />

        <label className="question">Nom <span className="required">*</span></label>
        <input
          type="text"
          name="nom"
          className="text-input"
          value={formData.nom}
          onChange={handleChange}
          placeholder="Dupont"
        />

        <label className="question">Nom de naissance</label>
        <input
          type="text"
          name="nomNaissance"
          className="text-input"
          value={formData.nomNaissance || ""}
          onChange={handleChange}
          placeholder="Martin"
        />

        <label className="question">Date de naissance <span className="required">*</span></label>
        <input
          type="date"
          name="naissance"
          className="text-input"
          value={formData.naissance}
          onChange={handleChange}
        />

        <label className="question">Je suis parrainé</label>
        <input
          type="text"
          name="parrainCode"
          className="text-input"
          value={formData.parrainCode || ""}
          onChange={handleChange}
          placeholder="ABCD24"
        />
          <h2>Rentrons dans les détails de votre financement :</h2>

{/* Type de prêt */}
<label className="question">Type de prêt <span className="required">*</span></label>
<select
  name="typePret"
  className="text-input"
  value={formData.typePret}
  onChange={handleChange}
>
  <option value="">-- Sélectionnez --</option>
  <option value="Prêt classique">Prêt classique</option>
  <option value="Prêt différé">Prêt différé</option>
</select>
<p className="input-description">
  Il s’agit du type de prêt immobilier le plus courant. Vous remboursez à la fois les intérêts et le capital.
</p>

{/* Montant initial du prêt */}
<label className="question">Montant initial du prêt (€) <span className="required">*</span></label>
<input
  type="number"
  name="montantPret"
  className="text-input"
  value={formData.montantPret || ""}
  onChange={handleChange}
  placeholder="Ex: 200000"
/>

{/* Durée initiale du prêt */}
<label className="question">
  Durée initiale du prêt <span className="required">*</span>
</label>
<div className="duration-field">
  <input
    type="number"
    name="duree"
    className="duration-input"
    value={formData.duree || ""}
    onChange={handleChange}
    min="0"
  />
  <span
    className="duration-unit"
    onClick={() =>
      setFormData((prev) => ({
        ...prev,
        dureeUnite: prev.dureeUnite === "Mois" ? "Années" : "Mois",
      }))
    }
  >
    {formData.dureeUnite}
  </span>
  
</div>





{/* Date de votre première mensualité */}
<label className="question">Date de votre première mensualité <span className="required">*</span></label>
<input
  type="month"
  name="dateMensualite"
  className="text-input"
  value={formData.dateMensualite || ""}
  onChange={handleChange}
/>

{/* Taux du prêt (hors assurance) */}
<label className="question">Taux du prêt (hors assurance)</label>
<input
  type="text"
  name="tauxPret"
  className="text-input"
  value={formData.tauxPret || ""}
  onChange={handleChange}
  placeholder="Ex: 1.65"
/>

{/* Capital restant dû */}
<label className="question">Capital restant dû (€)</label>
<input
  type="number"
  name="capitalRestant"
  className="text-input"
  value={formData.capitalRestant || ""}
  onChange={handleChange}
  placeholder="Ex: 150000"
/>

{/* Nom de la banque */}
<label className="question">Nom de votre banque <span className="required">*</span></label>
<input
  type="text"
  name="banque"
  className="text-input"
  value={formData.banque || ""}
  onChange={handleChange}
  placeholder="Ex: BNP Paribas"
/>

    
          <h2>Vous joindre</h2>
    
          <label className="question">Adresse e-mail <span className="required">*</span></label>
          <input
            type="email"
            name="email"
            className="text-input"
            value={formData.email}
            onChange={handleChange}
            placeholder="exemple@email.com"
          />
    
          <label className="question">Téléphone <span className="required">*</span></label>
          <input
            type="text"
            name="telephone"
            className="text-input"
            value={formData.telephone}
            onChange={handleChange}
            placeholder="+33XXXXXXXXX"
          />
    
          <div className="consent-section">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="rappel"
                checked={checkboxes.rappel}
                onChange={handleCheckboxChange}
              />
            J’accepte de recevoir des emails, conformément aux conditions générales et à la politique de données personnelles des sociétés du groupe AssureMoi.<span className="required">*</span>
            </label>
    
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="partenaires"
                checked={checkboxes.partenaires}
                onChange={handleCheckboxChange}
              />
             En cliquant sur « Suivant », j’envoie mes données à AssureMoi et accepte de recevoir des emails, conformément aux conditions générales et à la politique de données personnelles des sociétés du groupe AssureMoi.
            </label>
    
            <p className="required-note">* Champs obligatoires</p>
            <button
              className="submit-btn"
              onClick={handleSubmit}
              disabled={!checkboxes.rappel || loading}
              style={{
                backgroundColor: checkboxes.rappel && !loading ? "#67AE6E" : "#ddd",
                color: checkboxes.rappel && !loading ? "white" : "#888",
                cursor: checkboxes.rappel && !loading ? "pointer" : "not-allowed",
              }}
            >
              {loading ? "Envoi en cours..." : "Suivant"}
            </button>
          </div>
        </div>
      </div>
    );
    
  }

  // STEP 2 — Show the right form
  if (step === 2 && selectedFormType === "mutuelle") {
    return (
      <div className="form-wrapper">
        <Stepper currentStep={step} />
        <div className="contract-form">
        <img src="/AssureMoi.png" alt="AssureMoi Logo" className="logo" />
  <h2>Mon contrat Mutuelle</h2>

  <label className="question">
    Qui souhaitez-vous assurer ? <span className="required">*</span>
  </label>
  <div className="options-grid">
    {[
      "Moi",
      "Moi et mon conjoint",
      "Moi et mes enfants",
      "Moi, mon conjoint et mes enfants",
    ].map((opt) => (
      <button
        key={opt}
        className={`option-btn ${selectedOption === opt ? "selected" : ""}`}
        onClick={() => setSelectedOption(opt)}
      >
        {opt}
      </button>
    ))}
  </div>

  <label className="question">
    Quand souhaitez-vous que votre contrat débute ? <span className="required">*</span>
  </label>
  <input
  type="date"
  name="contractDate"
  className="text-input"
  value={contractDate}
  onChange={(e) => setContractDate(e.target.value)}
  min={new Date().toISOString().split("T")[0]}
  style={{
    appearance: "none",
    WebkitAppearance: "none",
    MozAppearance: "none",
    fontFamily: "inherit",
    fontSize: "1rem",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    width: "100%",
   
  }}
/>

</div>

<div className="contract-form">
  {/* MES COORDONNÉES */}
  <h2>Qui suis-je?</h2>

  <label className="question">Quelle est votre civilité ? <span className="required">*</span></label>
  <div className="options-grid small">
    {["Madame", "Monsieur"].map((opt) => (
      <button
        key={opt}
        className={`option-btn ${gender === opt ? "selected" : ""}`}
        onClick={() => setGender(opt)}
      >
        {opt}
      </button>
    ))}
  </div>

  <label className="question">Quel est votre prénom ? <span className="required">*</span></label>
<input
  type="text"
  name="prenom"
  className="text-input"
  value={formData.prenom}
  onChange={handleChange}
  placeholder="Jean"
/>

<label className="question">Quel est votre nom ? <span className="required">*</span></label>
<input
  type="text"
  name="nom"
  className="text-input"
  value={formData.nom}
  onChange={handleChange}
  placeholder="Dupont"
/>

<label className="question">Quelle est votre adresse ? <span className="required">*</span></label>
<input
  type="text"
  name="codePostal"
  className="text-input"
  value={formData.codePostal}
  onChange={handleChange}
  placeholder="10 rue de Paris, 75001"
/>

<label className="question">Quel est votre numéro de téléphone ? <span className="required">*</span></label>
<input
  type="text"
  name="telephone"
  className="text-input"
  value={formData.telephone}
  onChange={handleChange}
  placeholder="+33XXXXXXXXX"
/>
<p className="input-note">
  Conformément à la loi RGPD sur les protections de données, votre numéro de téléphone reste strictement confidentiel et ne sera transmis à aucun de nos collaborateurs sans votre aval.
</p>

<label className="question">Quelle est votre adresse email ? <span className="required">*</span></label>
<input
  type="email"
  name="email"
  className="text-input"
  value={formData.email}
  onChange={handleChange}
  placeholder="exemple@mail.com"
/>
<p className="input-note">
  Un email récapitulatif de votre demande de comparatif vous sera transmis. Un code à 6 chiffres y sera noté ; il permettra à votre expert de s’authentifier lorsqu’il vous contactera.
</p>

  {/* MON PROFIL */}
  <h2>Mon profil</h2>

  <label className="question">Quelle est votre date de naissance ? <span className="required">*</span></label>
  <input type="text" name="naissance" className="text-input" placeholder="jj/mm/aaaa" value={formData.naissance} onChange={handleChange} />

  <label className="question">Quelle est votre profession ? <span className="required">*</span></label>
  <select name="profession" className="text-input" value={formData.profession} onChange={handleChange}>
    <option value="">-- Sélectionnez --</option>
    <option value="Salarie">Salarié</option>
    <option value="Independant">Indépendant</option>
    <option value="Retraite">Retraité</option>
    <option value="Etudiant">Étudiant</option>
    <option value="Autre">Autre</option>
  </select>

  <label className="question">Quel est votre régime social ? <span className="required">*</span></label>
  <select name="regime" className="text-input" value={formData.regime} onChange={handleChange}>
    <option value="">-- Sélectionnez --</option>
    <option value="general">Régime général</option>
    <option value="msa">MSA</option>
    <option value="rsi">RSI</option>
    <option value="autre">Autre</option>
  </select>

  {/* MON NIVEAU DE REMBOURSEMENT */}
  <h2>Mon niveau de remboursement</h2>
  {Object.keys(sliders).map((key) => (
   <div className="slider-group" key={key}>
   <label className="slider-label">
     {iconMap[key]} <strong>{key.charAt(0).toUpperCase() + key.slice(1)}</strong>
   </label>
 
   <p className="reimbursement-text">{reimbursementLabels[key][sliders[key]]}</p>
 
   <div className="slider-with-labels">
   <div className="slider-track-wrapper">
  <input
    type="range"
    min="0"
    max="3"
    step="1"
    value={sliders[key]}
    onChange={(e) => handleSliderChange(key, e.target.value)}
    className="slider-input"
    style={{
      background: `linear-gradient(to right, #67AE6E 0%, #67AE6E ${(sliders[key] / 3) * 100}%, #eee ${(sliders[key] / 3) * 100}%, #eee 100%)`,
    }}
  />
  <div className="slider-lines">
    {[1, 2].map((i) => (
      <span
        key={i}
        className="slider-line"
        style={{ left: `${(i / 3) * 100}%` }}
      />
    ))}
  </div>
</div>

   </div>
 </div>
 
  ))}

  {/* CONSENTEMENT + BOUTON */}
  <div className="consent-section">
    <label className="checkbox-label">
      <input
        type="checkbox"
        name="rappel"
        checked={checkboxes.rappel}
        onChange={handleCheckboxChange}
      />
     Suite à ma demande de comparatif, j’accepte d’être rappelé par un expert qui s’authentifiera avec le code à 6 chiffres que j’ai reçu par mail.<span className="required">*</span>
    </label>

    <label className="checkbox-label">
      <input
        type="checkbox"
        name="partenaires"
        checked={checkboxes.partenaires}
        onChange={handleCheckboxChange}
      />
     J’autorise X à communiquer mes coordonnées et mes besoins à son expert qui me proposera gratuitement un devis.

    </label>

    <p className="required-note">* Champs obligatoires</p>

    <button
      className="submit-btn"
      onClick={handleSubmit}
      disabled={!checkboxes.rappel}
      style={{
        backgroundColor: checkboxes.rappel ? "#67AE6E" : "#ddd",
        color: checkboxes.rappel ? "white" : "#888",
        cursor: checkboxes.rappel ? "pointer" : "not-allowed",
      }}
    >
      Suivant
    </button>
  </div>
</div>
        

      </div>
    );
  }

  if (step === 2 && selectedFormType === "prevoyance") {
    const prevoyanceOptions = [
      {
        label: "IJH",
        description: `• Contribuer à amortir le coût d’une hospitalisation et de ses conséquences.
  • 10 niveaux d’indemnités de 20€ à 150€ par jour, doublé en cas d’accident.
  • Services : aide ménagère, médicaments, transport proches, garde enfants, soutien scolaire, animaux.`,
      },
      {
        label: "Capital décès",
        description: `• Capital jusqu’à 12 000€ versé aux bénéficiaires.
  • Aucun examen médical requis, versement sous 48h.
  • Cotisation fixe, assistance étendue dès la souscription.`,
      },
      {
        label: "Multi accident",
        description: `• Accidents de la vie : chutes, brûlures, etc.
  • Capital décès/infirmité jusqu’à 60 000€, indemnité journalière 60€, fractures/brûlures 500€.`,
      },
      {
        label: "Soutien financier",
        description: `• Indemnité mensuelle après perte d'emploi ou incapacité.
  • De 100€ à 1 000€ sur 6 à 24 mois.
  • Aide : transport, entretien, garde enfants, retour à l'emploi.`,
      },
    ];
  
    return (
      <div className="form-wrapper">
        <Stepper currentStep={step} />

        <div className="contract-form">
        <img src="/AssureMoi.png" alt="AssureMoi Logo" className="logo" />
          <h2>Je choisis une couverture</h2>
          <div className="hover-card-grid">
  {prevoyanceOptions.map((opt) => (
    <div
      key={opt.label}
      className={`hover-card ${selectedPrevoyance === opt.label ? "selected" : ""}`}
      onClick={() => setSelectedPrevoyance(opt.label)}
      style={{ cursor: "pointer" }}
    >
      <h3>{opt.label}</h3>
      {selectedPrevoyance === opt.label && (
        <p className="hover-description">{opt.description}</p>
      )}
    </div>
  ))}
 
  
</div>

  
          <h2>Qui suis-je ?</h2>
          <div className="options-grid small">
            {["Homme", "Femme"].map((opt) => {
              const isSelected =
                (opt === "Homme" && gender === "Madame") ||
                (opt === "Femme" && gender === "Monsieur");
  
              return (
                <button
                  key={opt}
                  className={`option-btn ${isSelected ? "selected" : ""}`}
                  onClick={() => setGender(opt === "Homme" ? "Monsieur" : "homme")}
                >
                  {opt}
                </button>
              );
            })}
          </div>
  
          <label className="question">Prénom <span className="required">*</span></label>
<input
  type="text"
  name="prenom"
  className="text-input"
  value={formData.prenom}
  onChange={handleChange}
  placeholder="Jean"
/>

<label className="question">Nom <span className="required">*</span></label>
<input
  type="text"
  name="nom"
  className="text-input"
  value={formData.nom}
  onChange={handleChange}
  placeholder="Dupont"
/>

<label className="question">Adresse <span className="required">*</span></label>
<input
  type="text"
  name="codePostal"
  className="text-input"
  value={formData.codePostal}
  onChange={handleChange}
  placeholder="10 rue de la Paix, 75000 Paris"
/>

<label className="question">Téléphone <span className="required">*</span></label>
<input
  type="text"
  name="telephone"
  className="text-input"
  value={formData.telephone}
  onChange={handleChange}
  placeholder="+33xxxxxxxxxx"
/>

<label className="question">E-mail <span className="required">*</span></label>
<input
  type="email"
  name="email"
  className="text-input"
  value={formData.email}
  onChange={handleChange}
  placeholder="exemple@email.com"
/>

          <div className="consent-section">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="rappel"
                checked={checkboxes.rappel}
                onChange={handleCheckboxChange}
              />
              J’accepte d’être rappelé par un expert. <span className="required">*</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="partenaires"
                checked={checkboxes.partenaires}
                onChange={handleCheckboxChange}
              />
              J’autorise X à transmettre mes coordonnées pour un devis gratuit.
            </label>
            <p className="required-note">* Champs obligatoires</p>
            <button
  className="submit-btn"
  onClick={handleSubmit}
  disabled={!checkboxes.rappel || loading}
  style={{
    backgroundColor: checkboxes.rappel && !loading ? "#67AE6E" : "#ddd",
    color: checkboxes.rappel && !loading ? "white" : "#888",
    cursor: checkboxes.rappel && !loading ? "pointer" : "not-allowed",
  }}
>
  {loading ? "Envoi en cours..." : "Suivant"}
</button>

          </div>
        </div>
      </div>
    );
  }
  
  

  // STEP 3 — THANK YOU
  if (step === 3) {
    return (
     <div className="thank-you">
        <img src="/AssureMoi.png" alt="AssureMoi Logo" className="logo" />

        <div className="checkmark-wrapper">
         
        </div>
        <h2>Merci pour votre demande !</h2>
        <p>
          Merci d’avoir rempli le formulaire de comparaison. Nous espérons pouvoir
          vous proposer les meilleures offres de mutuelles adaptées à vos besoins.
          <br />
          Un conseiller pourra vous recontacter si nécessaire.
        </p>
        <p>
          En cas de question, n’hésitez pas à nous contacter à {" "}
          <a href="mailto:contact@exepmle.fr">contact@exepmle.fr</a>.
        </p>
      </div>
    );
  }
 
  return null;
};

export default App;
