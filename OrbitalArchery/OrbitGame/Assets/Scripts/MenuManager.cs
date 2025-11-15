using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using UnityEngine.SceneManagement;


public class MenuManager : MonoBehaviour
{
    public GameObject infoPanel;
    public Button startButton;
    public AudioClip startAudio;
    public AudioClip titleMusic;

    // Start is called before the first frame update
    void Start()
    {
        AudioSource.PlayClipAtPoint(titleMusic, Camera.main.transform.position);
    }

    // Update is called once per frame
    public void StartGame()
    {
        startButton.interactable = false;

        AudioSource.PlayClipAtPoint(startAudio, Camera.main.transform.position);

        Invoke("LoadLevel", 4f);
        
    }

    public void InfoToggle()
    {
        if(infoPanel.activeSelf)
            infoPanel.SetActive(false);
        else
            infoPanel.SetActive(true);
    }

    void LoadLevel()
    {
        SceneManager.LoadScene("_Level_1");
    }
}
